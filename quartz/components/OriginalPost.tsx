import type { Element, Node, Root } from "hast"
import type { QuartzComponentProps } from "./types"

type PostSource = { href: string; label: "Original post" | "Source copy" | "Source excerpt" }

export function getPostSource({
  slug,
  frontmatter,
}: QuartzComponentProps["fileData"]): PostSource | null {
  const match = slug?.match(/^posts\/(blogspot|frankarr-com|linkedin|msdn|radio-userland)\/[^/]+$/)
  const value = frontmatter?.source_url
  if (!match || slug?.endsWith("/index") || typeof value !== "string") return null
  let url: URL
  try {
    url = new URL(value)
  } catch {
    return null
  }
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.port)
    return null
  const { hostname, pathname, hash } = url
  const frankarr = hostname === "frankarr.com" && /^\/\d{4}\/\d{2}\/\d{2}\/[^/]+\/?$/.test(pathname)
  const valid = {
    blogspot:
      hostname === "frankarr.blogspot.com" && /^\/\d{4}\/\d{2}\/[^/]+\.html$/.test(pathname),
    "frankarr-com": frankarr,
    linkedin:
      frankarr ||
      ((hostname === "www.linkedin.com" || hostname === "linkedin.com") &&
        /^\/pulse\/[^/]+\/?$/.test(pathname)),
    msdn:
      hostname === "learn.microsoft.com" &&
      /^\/en-us\/archive\/blogs\/frankarr\/[^/]+\/?$/.test(pathname),
    "radio-userland":
      hostname === "radio-weblogs.com" &&
      /^\/0124955\/\d{4}\/\d{2}\/\d{2}\.html$/.test(pathname) &&
      /^#a\d+$/.test(hash),
  }[match[1]]
  if (!valid) return null
  // These hosts support HTTPS, including archived Radio UserLand day pages.
  url.protocol = "https:"
  return {
    href: url.href,
    label:
      frontmatter?.source_kind === "excerpt"
        ? "Source excerpt"
        : match[1] === "linkedin" && frankarr
          ? "Source copy"
          : "Original post",
  }
}

function isElement(node: Node, tagName: string): node is Element {
  return node.type === "element" && (node as Element).tagName === tagName
}

// The Radio restoration added an inline credit to the end of each imported
// Markdown file. Display one credit without changing the preserved Markdown.
export function withoutLegacySourceLink(tree: Node, source: PostSource): Node {
  if (tree.type !== "root") return tree
  const root = tree as Root
  const index = root.children.findLastIndex(
    (node) => node.type !== "text" || node.value.trim() !== "",
  )
  const last = root.children[index]
  if (!last) return tree
  // Obsidian Flavored Markdown may wrap each paragraph in a div.el-p.
  const paragraph = isElement(last, "div") && last.children.length === 1 ? last.children[0] : last
  if (!isElement(paragraph, "p") || paragraph.children.length !== 1) return tree
  const [link] = paragraph.children
  if (!isElement(link, "a") || link.properties.href !== source.href) return tree
  const label = link.children
    .filter((node) => node.type === "text")
    .map((node) => node.value)
    .join("")
  if (label !== "Original Radio UserLand post") return tree
  return { ...root, children: root.children.filter((_, i) => i !== index) } as Root
}

export function OriginalPost({ source }: { source: PostSource }) {
  return (
    <p class="original-post">
      <a href={source.href} class="external">
        {source.label}
      </a>
    </p>
  )
}
