import { Link, useParams } from "react-router-dom";
import Seo, { SITEWIDE_OG_IMAGE } from "@/components/Seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DownloadCTA from "@/components/DownloadCTA";
import NotFound from "./NotFound";
import { ExternalLink, AlertTriangle, CreditCard } from "lucide-react";
import { CANCEL_GUIDES_PUBLISHED, cancelGuideCheckedDate, cancelGuideModifiedDate, getCancelGuide, getRelatedCancelGuides, paymentCancelGuides } from "@/data/cancelGuides";
import { cancelGuideSeo } from "@/data/cancelGuideSeo";

const OTHER_WAYS = ["google-play", "app-store", "upi-autopay", "card-autopay"];

const CancelGuidePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const guide = getCancelGuide(slug);
  if (!guide) return <NotFound />;

  const isService = guide.kind === "service";
  const title = isService ? `How to Cancel ${guide.name} in India` : `How to Cancel ${guide.name}`;
  const canonical = `https://saveiy.com/cancel/${guide.slug}`;
  const otherWays = paymentCancelGuides.filter((g) => OTHER_WAYS.includes(g.slug) && g.slug !== guide.slug);
  const relatedGuides = getRelatedCancelGuides(guide).filter((entry) => !otherWays.some((other) => other.slug === entry.slug) || !isService);
  const meta = cancelGuideSeo(guide);
  const checkedDate = cancelGuideCheckedDate(guide);
  const modifiedDate = cancelGuideModifiedDate(guide);
  const modifiedLabel = new Date(modifiedDate + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={meta.title}
        description={meta.description}
        canonical={canonical}
        type="article"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: title,
            description: meta.description,
            image: [SITEWIDE_OG_IMAGE],
            inLanguage: "en-IN",
            datePublished: CANCEL_GUIDES_PUBLISHED,
            dateModified: modifiedDate,
            author: { "@type": "Organization", name: "Saveiy", url: "https://saveiy.com/about" },
            publisher: { "@type": "Organization", name: "Saveiy", legalName: "Corewave Innovations Pvt. Ltd.", url: "https://saveiy.com/" },
            mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
            url: canonical,
          },
          {
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: title,
            description: guide.summary,
            inLanguage: "en-IN",
            step: guide.methods[0].steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://saveiy.com/" },
              { "@type": "ListItem", position: 2, name: "Cancel guides", item: "https://saveiy.com/cancel" },
              { "@type": "ListItem", position: 3, name: guide.name, item: canonical },
            ],
          },
        ]}
      />
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 md:px-12 pt-28 pb-16">
        <nav aria-label="Breadcrumb" className="text-[10px] font-mono uppercase tracking-widest text-primary mb-6">
          <Link to="/" className="hover:underline">Home</Link> / <Link to="/cancel" className="hover:underline">Cancel guides</Link> / {guide.category}
        </nav>

        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tighter leading-[0.95]">{title}</h1>
        <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">{guide.summary}</p>
        <p className="mt-3 text-xs font-mono text-muted-foreground">
          Updated <time dateTime={modifiedDate}>{modifiedLabel}</time>
          {" · Last checked "}<time dateTime={checkedDate}>{guide.lastChecked}</time>
          {guide.source && (
            <>
              {" · Source: "}
              <a href={guide.source.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                {guide.source.label}
              </a>
            </>
          )}
        </p>

        <div className="mt-10 space-y-6">
          {guide.methods.map((m) => (
            <section key={m.title} className="border border-border p-6">
              <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight">{m.title}</h2>
              <ol className="mt-4 space-y-3">
                {m.steps.map((s, i) => (
                  <li key={i} className="flex gap-3 text-sm md:text-base leading-relaxed">
                    <span className="font-mono text-primary font-bold shrink-0">{String(i + 1).padStart(2, "0")}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        {guide.notes.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2">
              <AlertTriangle size={18} className="text-primary" /> Good to know
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground list-disc pl-5">
              {guide.notes.map((n) => <li key={n}>{n}</li>)}
            </ul>
          </section>
        )}

        {guide.refund && (
          <section className="mt-8 bg-secondary border border-border p-5">
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Refunds</p>
            <p className="mt-2 text-sm">{guide.refund}</p>
          </section>
        )}

        {isService && (
          <section className="mt-10">
            <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2">
              <CreditCard size={18} className="text-primary" /> Paying another way?
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              If you can't find a cancel option, you're probably billed through one of these. Cancelling there stops the charge.
            </p>
            <div className="mt-4 grid sm:grid-cols-2 gap-px bg-border border border-border">
              {otherWays.map((g) => (
                <Link key={g.slug} to={`/cancel/${g.slug}`} className="bg-background p-4 hover:bg-secondary text-sm font-bold">
                  → {g.name}
                </Link>
              ))}
            </div>
          </section>
        )}

        {relatedGuides.length > 0 && (
          <section className="mt-10" aria-labelledby="related-cancellation-guides">
            <h2 id="related-cancellation-guides" className="font-display text-xl md:text-2xl font-bold tracking-tight">Related cancellation guides</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {relatedGuides.map((entry) => (
                <li key={entry.slug}>
                  <Link to={`/cancel/${entry.slug}`} className="block h-full border border-border p-4 text-sm font-semibold hover:bg-secondary hover:text-primary">
                    How to cancel {entry.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-10 flex flex-wrap gap-4 text-xs uppercase tracking-widest font-bold">
          {guide.source && (
            <a href={guide.source.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary inline-flex items-center gap-1">
              Official help page <ExternalLink size={12} />
            </a>
          )}
          {guide.blogSlug && (
            <Link to={`/blog/${guide.blogSlug}`} className="hover:text-primary">→ Read the full article</Link>
          )}
          <Link to="/cancel" className="hover:text-primary">→ All cancel guides</Link>
        </div>

        <div className="bg-foreground text-background p-8 md:p-12 mt-16 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tighter leading-[0.95]">
            Never miss a renewal again.
          </h2>
          <p className="mt-4 text-sm text-background/70">
            Saveiy finds your subscriptions, mandates and recurring bills, and reminds you before each charge.
          </p>
          <DownloadCTA location="cancel_guide" tone="dark" className="mt-8" />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CancelGuidePage;
