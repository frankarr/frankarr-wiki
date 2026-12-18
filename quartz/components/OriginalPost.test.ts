import assert from "node:assert/strict"
import test from "node:test"
import type { Element, Root } from "hast"
import type { FullSlug } from "../util/path"
import { getPostSource, withoutLegacySourceLink } from "./OriginalPost"

function source(slug: string, source_url: string, source_kind?: string) {
  return getPostSource({
    slug: slug as FullSlug,
    frontmatter: { title: "Test", source_url, source_kind },
  })
}

const radio = "https://radio-weblogs.com/0124955/2005/05/25.html#a858"

test("uses a direct source permalink and preserves a Radio post anchor", () => {
  assert.deepEqual(source("posts/radio-userland/volvo", radio.replace("https:", "http:")), {
    href: radio,
    label: "Original post",
  })
  assert.equal(source("posts/radio-userland/volvo", radio, "excerpt")?.label, "Source excerpt")
  assert.equal(
    source("posts/linkedin/article", "https://frankarr.com/2016/10/09/1000-days/")?.label,
    "Source copy",
  )
  assert.equal(
    source("posts/linkedin/article", "https://www.linkedin.com/pulse/article")?.label,
    "Original post",
  )
})

test("does not link archive listings, unrelated hosts or unsafe URLs", () => {
  assert.equal(source("posts/radio-userland/volvo", radio.split("#")[0]), null)
  assert.equal(source("posts/radio-userland/index", radio), null)
  assert.equal(source("posts/radio-userland/volvo", "javascript:alert(1)"), null)
  assert.equal(source("posts/radio-userland/volvo", "https://other.example/post#a858"), null)
  assert.equal(source("posts/linkedin/59", ""), null)
  assert.equal(source("posts/blogspot/story", "https://frankarr.blogspot.com/2005/07/"), null)
})

test("removes only the matching legacy credit from display, without mutating the tree", () => {
  const tree: Root = {
    type: "root",
    children: [
      {
        type: "element",
        tagName: "p",
        properties: {},
        children: [{ type: "text", value: "Post body" }],
      },
      {
        type: "element",
        tagName: "p",
        properties: {},
        children: [
          {
            type: "element",
            tagName: "a",
            properties: { href: radio },
            children: [{ type: "text", value: "Original Radio UserLand post" }],
          },
        ],
      },
      { type: "text", value: "\n" },
    ],
  }
  const postSource = { href: radio, label: "Original post" } as const
  const rendered = withoutLegacySourceLink(tree, postSource) as Root
  assert.deepEqual(rendered.children, [tree.children[0], tree.children[2]])
  assert.equal(tree.children.length, 3)
  const wrapped: Root = {
    type: "root",
    children: [
      tree.children[0],
      {
        type: "element",
        tagName: "div",
        properties: { className: ["el-p"] },
        children: [tree.children[1] as Element],
      },
    ],
  }
  assert.deepEqual((withoutLegacySourceLink(wrapped, postSource) as Root).children, [
    tree.children[0],
  ])
  assert.equal(
    withoutLegacySourceLink(tree, { ...postSource, href: radio.replace("a858", "a859") }),
    tree,
  )
})
