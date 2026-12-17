#!/usr/bin/env python3
"""
sync_frankarr_posts.py
Syncs new frankarr.com posts to the wiki as Markdown files.
Fetches from WP REST API, converts to frontmatter + markdown, commits to repo.
"""

import os, json, re, subprocess, sys
from datetime import datetime, timezone
from pathlib import Path

WP_API = "https://frankarr.com/wp-json/wp/v2/posts"
OUTPUT_DIR = Path("content/posts/frankarr-com")
STATE_FILE = Path(".frankarr-sync-state.json")
PLATFORM = "frankarr-com"

def get_latest_known_date():
    if STATE_FILE.exists():
        state = json.loads(STATE_FILE.read_text())
        return state.get("latest_date", "2020-01-01")
    # Fall back to scanning existing files
    dates = []
    for f in OUTPUT_DIR.glob("*.md"):
        content = f.read_text()
        m = re.search(r'^date:\s*["\'](\d{4}-\d{2}-\d{2})', content, re.MULTILINE)
        if m:
            dates.append(m.group(1))
    return max(dates) if dates else "2020-01-01"

def save_latest_date(date_str):
    STATE_FILE.write_text(json.dumps({"latest_date": date_str, "updated": datetime.now(timezone.utc).isoformat()}))

def slugify(text):
    text = text.lower()
    text = re.sub(r'[^\w\s-]', '', text)
    text = re.sub(r'[\s_]+', '-', text)
    text = re.sub(r'-+', '-', text)
    return text.strip('-')[:80]

def html_to_markdown(html):
    """Basic HTML to markdown conversion."""
    import html as htmlmod
    # Decode entities
    text = htmlmod.unescape(html)
    # Strip all HTML tags
    text = re.sub(r'<[^>]+>', '', text)
    # Clean up whitespace
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()

def fetch_new_posts(after_date):
    import urllib.request
    page = 1
    all_posts = []
    while True:
        url = f"{WP_API}?per_page=20&page={page}&orderby=date&order=desc&after={after_date}T00:00:00&_fields=id,slug,title,date,content,excerpt,link"
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "frankarr-wiki-sync/1.0"})
            resp = urllib.request.urlopen(req, timeout=30)
            posts = json.loads(resp.read())
            if not posts:
                break
            all_posts.extend(posts)
            if len(posts) < 20:
                break
            page += 1
        except Exception as e:
            print(f"Error fetching page {page}: {e}")
            break
    return all_posts

def post_to_markdown(post):
    slug = post.get("slug", slugify(post["title"]["rendered"]))
    import html as _html
    title = _html.unescape(post["title"]["rendered"])
    date = post["date"][:10]  # YYYY-MM-DD
    source_url = post.get("link", f"https://frankarr.com/{slug}/")
    
    # Convert content
    content_html = post["content"]["rendered"]
    content_md = html_to_markdown(content_html)
    
    frontmatter = f"""---
title: "{title.replace('"', "'")}"
platform: "{PLATFORM}"
era: "now"
date: "{date}"
source_url: "{source_url}"
---

"""
    return slug, frontmatter + content_md

def main():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    
    latest_date = get_latest_known_date()
    print(f"Fetching posts after: {latest_date}")
    
    posts = fetch_new_posts(latest_date)
    print(f"Found {len(posts)} new post(s)")
    
    if not posts:
        print("Nothing to sync.")
        return 0
    
    new_files = []
    newest_date = latest_date
    
    for post in posts:
        slug, content = post_to_markdown(post)
        filepath = OUTPUT_DIR / f"{slug}.md"
        
        if filepath.exists():
            print(f"  Skip (exists): {slug}")
            continue
        
        filepath.write_text(content)
        print(f"  Created: {slug} ({post['date'][:10]})")
        new_files.append(str(filepath))
        
        if post["date"][:10] > newest_date:
            newest_date = post["date"][:10]
    
    if new_files:
        save_latest_date(newest_date)
        print(f"\nSynced {len(new_files)} new post(s). Latest date: {newest_date}")
    
    return len(new_files)

if __name__ == "__main__":
    count = main()
    sys.exit(0)
