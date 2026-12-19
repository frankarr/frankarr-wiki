# frankarr-wiki

**Frank Arrigo — Digital Archive Wiki (2003–2026)**

A public archive of everything Frank Arrigo wrote across the web over 40+ years in Australian technology. 4,000+ posts. One place. soon to be searchable

Work in Progress 🚧👷🏗️💻

🌐 **[wiki.frankarr.com](https://wiki.frankarr.com)**

---

## What It Is

A searchable, browsable digital archive spanning Frank's entire writing life — from early blogging on Radio UserLand in 2003 through to frankarr.com in 2026. Built as a [Quartz](https://quartz.jzhao.xyz) digital garden, hosted on Cloudflare Pages.

---

## Sources

Each platform was scraped, cleaned, and converted to Markdown with consistent frontmatter (`title`, `date`, `platform`, `era`, `source_url`, `tags`).

| Platform | Posts | Span | Where found |
|----------|------:|------|-------------|
| [MSDN Blog](https://learn.microsoft.com/en-us/archive/blogs/frankarr/) | 1,709 | 2003–2013 | Microsoft Learn archive |
| [Radio UserLand](http://radio-weblogs.com/0124955/) | 1,421 | May 2003–2008 | radio-weblogs.com — original host, still live |
| [Blogspot](https://frankarr.blogspot.com) | 117 | 2003–2008 | frankarr.blogspot.com |
| [frankarr.com](https://frankarr.com) | 744 | 2011–2026 | WordPress export |
| [LinkedIn Articles](https://www.linkedin.com/in/frankarr/) | 18 | 2017–2022 | LinkedIn Pulse |

## First Posts

The oldest verified post on each platform:

| Platform | Date | Title | Wiki | Original |
|----------|------|-------|------|----------|
| Radio UserLand | 23 May 2003 | *(untitled)* | [wiki.frankarr.com/posts/radio-userland/untitled-2003-05-23-a1](https://wiki.frankarr.com/posts/radio-userland/untitled-2003-05-23-a1) | [radio-weblogs.com](https://radio-weblogs.com/0124955/2003/05/23.html#a1) |
| Blogspot | 29 Jun 2003 | Dee-molition answers critics | [wiki.frankarr.com/posts/blogspot/dee-molition-answers-critics](https://wiki.frankarr.com/posts/blogspot/dee-molition-answers-critics) | [frankarr.blogspot.com](https://frankarr.blogspot.com/2003/06/dee-molition-answers-critics.html) |
| MSDN Blog | 3 Dec 2003 | first post | [wiki.frankarr.com/posts/msdn/first-post](https://wiki.frankarr.com/posts/msdn/first-post) | [learn.microsoft.com](https://learn.microsoft.com/en-us/archive/blogs/frankarr/first-post) |


Posts are organised under `content/posts/<platform>/` with one `.md` file per post.

Each post with a recorded article permalink shows an **Original post** link below the article. Links to a copy on another platform are labelled **Source copy**, and links to an excerpt in a larger article are labelled **Source excerpt**. The layout reads `source_url` from post frontmatter, so new imports get the same link without adding anything to the body. If there is no article-level source, the layout omits the link. The corrections to existing import URLs are recorded in `archive/source-permalink-corrections.tsv`.

---

## Social Archives

In addition to blog posts, the wiki documents Frank's social media footprint.

### Twitter / X — @frankarr

- **60,689 tweets** spanning December 2006 to December 2026 (20 years)
- Full archive exported December 2026, stored locally
- Year-by-year breakdown at [wiki.frankarr.com/posts/twitter](https://wiki.frankarr.com/posts/twitter/)
- Peak year: 2016 (7,371 tweets)
- Top mention: @stkildafc (1,633 times)
- Top hashtag: #melble (1,442 uses)
- See also: [Twenty Years on X — What 60,000 Tweets Actually Look Like](https://frankarr.com/2026/09/28/twenty-years-on-x-formerly-twitter-what-35000-tweets-actually-look-like/)

### LinkedIn — Frank Arrigo

- **7,818 connections** built over 20+ years
- **11,274 posts** published on the platform
- **18 long-form articles** via LinkedIn Pulse (included in posts above)
- Full 20-position career timeline from Aspect Computing (1984) to SmallBizAI.au (2026)
- Overview at [wiki.frankarr.com/posts/linkedin/overview](https://wiki.frankarr.com/posts/linkedin/overview/)
- Full export downloaded December 2026

---

## Browse by Era

Posts are tagged by career era. Each era page includes a full role breakdown sourced from LinkedIn.

| Era | Years | Roles | Context |
|-----|-------|-------|---------|
| [Aspect Computing](https://wiki.frankarr.com/era/aspect) | 1984–1991 | Analyst Programmer | Pre-internet. Mainframes, minis, PCs. |
| [Microsoft](https://wiki.frankarr.com/era/microsoft) | 1991–2014 | 8 roles across AU, Redmond, APAC | 23 years. .NET, TechEd, evangelism, ninemsn. |
| [Telstra](https://wiki.frankarr.com/era/telstra) | 2014–2018 | API Evangelist + CTOi + muru-D mentor | APIs, startups, developer relations. |
| [Amazon Web Services](https://wiki.frankarr.com/era/aws) | 2018–2024 | 4 SA leadership roles | ANZ + APJ Solutions Architecture. |
| [Now](https://wiki.frankarr.com/era/now) | 2024– | Founder, SmallBizAI.au | Career break. London. Building in public. |

---

## Tools & Process

### Stack

- **[Quartz v5](https://quartz.jzhao.xyz)** — static site generator. Handles Markdown → HTML, full-text search, graph view, backlinks, and tag pages.
- **[Cloudflare Pages](https://pages.cloudflare.com)** — hosting. Auto-deploys on push to `main`.
- **Python 3** — all scraping, cleaning, and frontmatter generation.
- **GitHub Actions** — CI/CD pipeline (`ci.yaml`).

### How Each Source Was Processed

**MSDN Blog** — Scraped from the Microsoft Learn archive. Frontmatter `source_url` links back to the live archive page.

**Radio UserLand** — Fetched from `radio-weblogs.com/0124955/` — the original host, still live. Posts include original Technorati-era tags.

**Blogspot** — Scraped from `frankarr.blogspot.com`. Encoding issues and malformed dates fixed in the cleaning pass.

**frankarr.com** — Exported from WordPress, converted to Markdown. Post URLs preserved as `source_url`.

**LinkedIn Articles** — Scraped from LinkedIn Pulse public URLs. LinkedIn does not expose article content via API.

**Twitter / X** — Full archive exported from X in December 2026. Parsed with a custom Python script: 60,689 tweets from `tweets.js` (part 0: 52,289) and `tweets-part1.js` (part 1: 8,400).

**LinkedIn export** — Full data export downloaded December 2026 (`Complete_LinkedInDataExport_12-16-2026.zip`). Includes connections, posts, positions, recommendations.

### Cleaning (`scripts/fix_formatting.py`)

After initial scrape, a formatting pass was run across all 3,975+ files to fix:

1. **Mojibake** — UTF-8 multibyte sequences mis-decoded as Latin-1/Windows-1252
2. **Bad dates** — malformed or missing dates recovered from `source_url` path or body date lines
3. **Untitled posts** — Blogspot posts with no frontmatter title had the real title extracted from the first body line
4. **Chrome footers** — comment counts, trackback sections, and copyright boilerplate stripped
5. **Tag deduplication** — tags normalised for case and exact duplicates removed

```bash
python3 scripts/fix_formatting.py --dry-run     # preview changes
python3 scripts/fix_formatting.py               # run live
python3 scripts/fix_formatting.py --platform msdn  # one platform only
```

### Deployment

Push to `main` → GitHub Actions builds Quartz → deploys to Cloudflare Pages → live at `wiki.frankarr.com`.

---

## TODO

### Navigation
- [x] **Automated breadcrumbs** — `github:quartz-community/breadcrumbs` installed; sitewide breadcrumbs live on every page via `layout: position: beforeBody` in plugins config.
- [x] **Site-wide nav bar** — Home · Platforms · Eras · Twitter / X · LinkedIn, injected via DefaultFrame + FullWidthFrame (Dec 19 2026)

### Content
- [x] **frankarr.com sync** — GitHub Action `.github/workflows/sync-frankarr-posts.yaml`, runs Mon 6am UTC
- [ ] **Fix "Browse all posts" on era pages** — posts have correct `era` frontmatter but the Quartz tag/folder plugin isn't rendering them. Needs investigation into which plugin handles custom frontmatter fields.
- [ ] **More wiki feedback from Frank** — content improvements to come (deferred from Dec 2026 session)
- [ ] **Individual LinkedIn post pages** — currently only the overview and articles are in the wiki; individual LinkedIn posts (11,274) are documented by count only
- [ ] **Blogger/Typepad era** — any additional early blog platforms to investigate

### Infrastructure
- [ ] **Search improvement** — Quartz full-text search works but could be tuned for era/platform filtering
- [ ] **Graph view** — explore whether the Quartz graph view adds value for navigating 4,000+ posts

---

## Changelog

| Date | What changed |
|------|-------------|
| Dec 19 2026 | Sitewide nav bar live: `frankarr wiki · Platforms · Eras` — horizontal on mobile, build timestamp footer added |
| Dec 18 2026 | First Posts section added to README with wiki + original source links; Radio UserLand confirmed oldest (23 May 2003) | Blogspot 29 Jun 2003, Radio UserLand 23 May 2003 (oldest), MSDN 3 Dec 2003. OriginalPost component added — all posts link back to source. |
| Dec 17 2026 | Breadcrumbs live sitewide: `Home › section › page` on every page (Quartz breadcrumbs plugin) |
| Dec 17 2026 | Dates hidden from folder listing pages (posts/, era/ nav) — cleaner navigation view |
| Dec 17 2026 | HTML entities fixed in frankarr.com post titles (`&#8217;` etc) — sync script + 7 existing files patched |
| Dec 2026 | frankarr.com auto-sync: GitHub Action runs weekly (Mon 6am UTC), syncs new posts via WP REST API |
| Dec 2026 | Era pages enriched with full LinkedIn role breakdowns and archive links |
| Dec 2026 | Twitter/X archive overview added: 60,689 tweets, year-by-year table, top hashtags/mentions |
| Dec 2026 | LinkedIn overview added: 7,818 connections, 11,274 posts, 20-position career timeline |
| Dec 2026 | Homepage updated with Twitter/X and LinkedIn sections |
| Dec 2026 | Era pages created for all 5 career eras (Aspect, Microsoft, Telstra, AWS, Now) |
| Dec 2026 | Initial build: 4,009 posts across MSDN, Radio UserLand, Blogspot, frankarr.com, LinkedIn |

---

*Built by [Claw 🦞](https://smallbizai.au)*
