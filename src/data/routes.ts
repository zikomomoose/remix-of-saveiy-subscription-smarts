import { posts } from "./posts";
import { alternativeSlugs } from "../pages/AlternativesPage";
import { cancelGuides, cancelGuideModifiedDate } from "./cancelGuides";

export type PublicRoute = {
  path: string;
  lastmod: string;
  indexable: boolean;
};

const staticRoutes: PublicRoute[] = [
  { path: "/", lastmod: "2026-12-18", indexable: true },
  { path: "/product", lastmod: "2026-09-27", indexable: true },
  { path: "/how-it-works", lastmod: "2026-09-27", indexable: true },
  { path: "/about", lastmod: "2026-09-27", indexable: true },
  { path: "/privacy", lastmod: "2026-12-19", indexable: true },
  { path: "/terms", lastmod: "2026-12-19", indexable: true },
  { path: "/blog", lastmod: "2026-12-19", indexable: true },
  { path: "/cancel", lastmod: "2026-12-19", indexable: true },
  { path: "/delete", lastmod: "2026-12-19", indexable: true },
  { path: "/alternatives", lastmod: "2026-12-17", indexable: true },
];

const toIsoDate = (date: string) => new Date(`${date} 00:00:00 UTC`).toISOString().slice(0, 10);

export const publicRoutes: PublicRoute[] = [
  ...staticRoutes,
  ...posts.map((post) => ({
    path: `/blog/${post.slug}`,
    lastmod: toIsoDate(post.lastUpdated || post.date),
    indexable: true,
  })),
  ...alternativeSlugs.map((slug) => ({
    path: `/alternatives/${slug}`,
    lastmod: "2026-12-19",
    indexable: true,
  })),
  ...cancelGuides.map((guide) => ({
    path: `/cancel/${guide.slug}`,
    lastmod: cancelGuideModifiedDate(guide),
    indexable: true,
  })),
];
