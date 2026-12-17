import { readFileSync } from "node:fs";
import { posts } from "../src/data/posts";

const sitemap = readFileSync("dist/sitemap.xml", "utf8");
const seenTitles = new Set<string>();

for (const post of posts) {
  const path = "/blog/" + post.slug;
  const url = "https://saveiy.com" + path;
  const html = readFileSync("dist" + path + ".html", "utf8");
  const title = post.title.trim().toLowerCase();
  if (seenTitles.has(title)) throw new Error("Duplicate article title: " + post.title);
  seenTitles.add(title);

  const checks = [
    sitemap.includes("<loc>" + url + "</loc>"),
    html.includes('rel="canonical" href="' + url + '"'),
    (html.match(/<h1(?:\s|>)/g) ?? []).length === 1,
    !/name="robots" content="[^"]*noindex/i.test(html),
    /name="description" content="[^"]+"/.test(html),
    html.includes('"@type":"Article"'),
    html.includes('"@type":"BreadcrumbList"'),
    !post.faqs?.length || html.includes('"@type":"FAQPage"'),
  ];
  if (!checks.every(Boolean)) throw new Error("Rendered SEO check failed for " + path);
}

console.log("Verified " + posts.length + " prerendered articles and sitemap entries.");
