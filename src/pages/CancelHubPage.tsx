import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Seo, { SITEWIDE_OG_IMAGE } from "@/components/Seo";
import { breadcrumbSchema } from "@/components/Breadcrumbs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DownloadCTA from "@/components/DownloadCTA";
import { Search } from "lucide-react";
import { CANCEL_GUIDES_PUBLISHED, CANCEL_GUIDES_UPDATED, findCancelGuideForApp, paymentCancelGuides, serviceCancelGuides } from "@/data/cancelGuides";

const title = "Cancel Subscriptions and AutoPay in India | Saveiy";
const description = "Learn to cancel subscriptions, UPI AutoPay mandates, card auto-debits and recurring bills in India with practical, service-specific guides.";

const GENERAL_STEPS = [
  "Find out how you pay. Look at the charge on your bank or card statement, or check Google Play subscriptions, your Apple subscriptions, and the AutoPay list in your UPI app.",
  "If Google Play, Apple or a telecom plan bills you, cancel it there. The service usually can't cancel it for you.",
  "Otherwise, sign in to the service's website and look under Account, Billing, Plan or Subscription for Cancel, Turn off auto-renew or Downgrade to free.",
  "If you pay by UPI AutoPay, card or bank mandate, remove the mandate too, so no retry gets through.",
  "Keep the cancellation email or a screenshot until the next billing date has passed without a charge.",
];

const CancelHubPage = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  // Read ?app= only after mount so the first render matches the prerendered HTML
  const [appName, setAppName] = useState("");
  useEffect(() => {
    setAppName((params.get("app") || "").slice(0, 60).trim());
  }, [params]);

  // Links from the Saveiy app: go straight to the guide when we have one
  const matched = findCancelGuideForApp(appName);
  useEffect(() => {
    if (matched) navigate(`/cancel/${matched.slug}`, { replace: true });
  }, [matched, navigate]);

  const services = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return serviceCancelGuides;
    return serviceCancelGuides.filter(
      (g) => g.name.toLowerCase().includes(q) || g.aliases.some((a) => a.toLowerCase().includes(q)),
    );
  }, [query]);

  const serviceCategories = useMemo(() => {
    const categories = [...new Set(services.map((guide) => guide.category))].sort((a, b) => a.localeCompare(b, "en"));
    return categories.map((category) => ({
      category,
      guides: services.filter((guide) => guide.category === category),
    }));
  }, [services]);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={title}
        description={description}
        canonical="https://saveiy.com/cancel"
        noindex={!!appName}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "How to cancel a subscription or recurring payment",
            description,
            image: [SITEWIDE_OG_IMAGE],
            author: { "@type": "Organization", name: "Saveiy", url: "https://saveiy.com/about" },
            publisher: { "@type": "Organization", name: "Saveiy", url: "https://saveiy.com/" },
            inLanguage: "en-IN",
            datePublished: CANCEL_GUIDES_PUBLISHED,
            dateModified: CANCEL_GUIDES_UPDATED,
            mainEntityOfPage: { "@type": "WebPage", "@id": "https://saveiy.com/cancel" },
            url: "https://saveiy.com/cancel",
          },
          breadcrumbSchema([{ label: "Home", path: "/" }, { label: "Cancel guides", path: "/cancel" }]),
        ]}
      />
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 md:px-12 pt-28 pb-16">
        <nav aria-label="Breadcrumb" className="text-[10px] font-mono uppercase tracking-widest text-primary mb-6">
          <Link to="/" className="hover:underline">Home</Link> / Cancel guides
        </nav>

        <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tighter leading-[0.95]">
          How to cancel a subscription or recurring payment
        </h1>

        {appName ? (
          <div className="mt-8 border border-primary p-6">
            <p className="text-sm md:text-base">
              We don't have a step-by-step guide for <strong>{appName}</strong> yet. These steps work for almost any service:
            </p>
          </div>
        ) : (
          <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
            Pick your service below, or follow the general steps. Each guide is checked against the provider's official help page.
          </p>
        )}

        <p className="mt-3 text-xs text-muted-foreground">Guide library updated <time dateTime={CANCEL_GUIDES_UPDATED}>{new Date(CANCEL_GUIDES_UPDATED + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>.</p>

        <section className="mt-8">
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tighter">Cancel anything in 5 steps</h2>
          <ol className="mt-6 space-y-3 max-w-3xl">
            {GENERAL_STEPS.map((s, i) => (
              <li key={i} className="flex gap-3 text-sm md:text-base leading-relaxed">
                <span className="font-mono text-primary font-bold shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tighter">By how you pay</h2>
          <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-px bg-border border border-border">
            {paymentCancelGuides.map((g) => (
              <Link key={g.slug} to={`/cancel/${g.slug}`} className="bg-background p-5 hover:bg-secondary">
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{g.category}</p>
                <p className="mt-2 font-bold">{g.name}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tighter">By service</h2>
            <label className="flex items-center gap-2 border border-border px-3 h-10 w-full sm:w-72">
              <Search size={14} className="text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a service"
                aria-label="Search a service"
                className="bg-transparent outline-none text-sm w-full"
              />
            </label>
          </div>
          {serviceCategories.map(({ category, guides }) => (
            <section key={category} className="mt-8">
              <h3 className="font-display text-xl font-bold">{category}</h3>
              <div className="mt-4 grid sm:grid-cols-2 md:grid-cols-3 gap-px bg-border border border-border">
                {guides.map((g) => (
                  <Link key={g.slug} to={`/cancel/${g.slug}`} className="bg-background p-5 hover:bg-secondary">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{g.category}</p>
                    <p className="mt-2 font-bold">{g.name}</p>
                  </Link>
                ))}
              </div>
            </section>
          ))}
          {services.length === 0 && (
            <p className="mt-4 text-sm text-muted-foreground">No guide for that yet. Use the 5 steps above.</p>
          )}
        </section>

        <div className="bg-foreground text-background p-8 md:p-12 mt-16 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tighter leading-[0.95]">
            Know what's renewing before it charges you.
          </h2>
          <p className="mt-4 text-sm text-background/70">
            Saveiy finds your subscriptions, mandates and recurring bills, and reminds you before each charge.
          </p>
          <DownloadCTA location="cancel_hub" tone="dark" className="mt-8" />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CancelHubPage;
