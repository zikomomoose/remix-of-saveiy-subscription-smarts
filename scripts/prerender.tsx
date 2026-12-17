import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { renderToString } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import { AppShell, type Pages } from "../src/AppShell";
import Index from "../src/pages/Index";
import Product from "../src/pages/Product";
import HowItWorks from "../src/pages/HowItWorks";
import About from "../src/pages/About";
import Privacy from "../src/pages/Privacy";
import Terms from "../src/pages/Terms";
import Blog from "../src/pages/Blog";
import BlogPost from "../src/pages/BlogPost";
import DeleteAccount from "../src/pages/DeleteAccount";
import AlternativesPage, { AlternativesHub } from "../src/pages/AlternativesPage";
import CancelHubPage from "../src/pages/CancelHubPage";
import CancelGuidePage from "../src/pages/CancelGuidePage";
import { publicRoutes } from "../src/data/routes";
import { blogSlugRedirects } from "../src/data/blogRedirects";
import { legacyRedirects } from "../src/data/seoRedirects";
import { canonicalForPath } from "../src/components/Seo";

const pages: Pages = {
  Index,
  Product,
  HowItWorks,
  About,
  Privacy,
  Terms,
  Blog,
  BlogPost,
  DeleteAccount,
  AlternativesPage,
  AlternativesHub,
  CancelHubPage,
  CancelGuidePage,
};

const root = process.cwd();
const template = readFileSync(join(root, "dist/index.html"), "utf8");

type HelmetContext = { helmet?: Record<string, { toString: () => string }> };

const renderPage = (path: string, notFound = false) => {
  const helmetContext: HelmetContext = {};
  const body = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={path}>
        <AppShell pages={pages} />
      </StaticRouter>
    </HelmetProvider>,
  );
  const helmet = helmetContext.helmet;
  const head = ["title", "priority", "meta", "link", "script"]
    .map((key) => helmet?.[key]?.toString() || "")
    .join("\n");
  if ((body.match(/<h1(?:\s|>)/g) ?? []).length !== 1) {
    throw new Error(`Expected one H1 on ${path}`);
  }
  if (!head.includes('name="description" content="')) {
    throw new Error(`Missing meta description on ${path}`);
  }
  if (!notFound && !head.includes(`rel="canonical" href="${canonicalForPath(path)}"`)) {
    throw new Error(`Missing self-referencing canonical on ${path}`);
  }
  if (!notFound && /name="robots" content="[^"]*noindex/.test(head)) {
    throw new Error(`Public page unexpectedly marked noindex: ${path}`);
  }
  return template
    .replace("</head>", () => `${head}\n</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
};

for (const route of publicRoutes) {
  const output = route.path === "/" ? join(root, "dist/index.html") : join(root, "dist", `${route.path.slice(1)}.html`);
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, renderPage(route.path));
}

writeFileSync(join(root, "dist/404.html"), renderPage("/404", true));

const publicPaths = new Set(publicRoutes.map((route) => route.path));
for (const target of [...Object.values(legacyRedirects), ...Object.values(blogSlugRedirects).map((slug) => `/blog/${slug}`)]) {
  if (!publicPaths.has(target)) throw new Error(`Redirect destination is missing: ${target}`);
}

const redirects = [
  "/privacy-policy  /privacy  301",
  "/waitlist  /  301",
  ...Object.entries(blogSlugRedirects).map(([from, to]) => `/blog/${from}  /blog/${to}  301`),
  ...Object.entries(legacyRedirects).map(([from, to]) => `/${from}  ${to}  301`),
].join("\n") + "\n";
writeFileSync(join(root, "dist/_redirects"), redirects);

const escapeXml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${publicRoutes
  .filter((route) => route.indexable)
  .map((route) => `  <url><loc>${escapeXml(canonicalForPath(route.path))}</loc><lastmod>${route.lastmod}</lastmod></url>`)
  .join("\n")}\n</urlset>\n`;
writeFileSync(join(root, "dist/sitemap.xml"), sitemap);
writeFileSync(join(root, "public/sitemap.xml"), sitemap);

console.log(`Prerendered ${publicRoutes.length} routes and 404.html. Wrote canonical sitemap and permanent redirects.`);
