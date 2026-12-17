import { Link } from "react-router-dom";
import { canonicalForPath } from "@/components/Seo";

export type Breadcrumb = { label: string; path: string };

export const breadcrumbSchema = (items: readonly Breadcrumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(({ label, path }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: label,
    item: canonicalForPath(path),
  })),
});

export default function Breadcrumbs({ items }: { items: readonly Breadcrumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted-foreground">
      <ol className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        {items.map(({ label, path }, index) => (
          <li key={path} className="inline-flex items-baseline gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {index === items.length - 1 ? (
              <span aria-current="page">{label}</span>
            ) : (
              <Link to={path} className="text-primary hover:underline">{label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
