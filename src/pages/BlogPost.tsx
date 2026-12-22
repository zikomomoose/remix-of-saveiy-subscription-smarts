import Seo from "@/components/Seo";
import DownloadCTA from "@/components/DownloadCTA";
import Breadcrumbs, { breadcrumbSchema } from "@/components/Breadcrumbs";
import { PLAY_STORE_URL } from "@/lib/app-links";
import { Link, useParams, Navigate } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { posts } from "@/data/posts";
import { getBlogCancelGuide } from "@/data/cancelGuides";
import { blogSlugRedirects } from "@/data/blogRedirects";
import { trackBlogRead, trackButtonClick } from "@/lib/analytics";
import NotFound from "./NotFound";
const formatDateForSchema = (dateStr: string) => {
  try {
    return new Date(`${dateStr} 00:00:00 UTC`).toISOString().split("T")[0];
  } catch (e) {
    return dateStr;
  }
};

// Supported inline links are same-site paths and HTTPS references to official sources.
const renderInline = (text: string) => {
  const linkClassName = "text-primary underline underline-offset-4 hover:text-primary/80";
  const parts = text.split(/(\[[^\]]+\]\((?:\/(?!\/)|https:\/\/)[^)\s]*\))/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(((?:\/(?!\/)|https:\/\/)[^)\s]*)\)$/);
    if (!match) return part;
    const [, label, destination] = match;
    if (destination.startsWith("https://")) {
      return <a key={i} href={destination} target="_blank" rel="noopener noreferrer" className={linkClassName}>{label}</a>;
    }
    return <Link key={i} to={destination} className={linkClassName}>{label}</Link>;
  });
};

const author = {
  name: "Rahul Khurana",
  jobTitle: "Co-founder & CEO",
  profile: "/about#team",
  sameAs: "https://www.linkedin.com/in/rahul-khurana1/",
  bio: "Rahul Khurana is the co-founder and CEO of Saveiy. He leads product and engineering for the subscription tracker.",
};

const Article = ({ post }: { post: (typeof posts)[number] }) => {
  const url = `https://saveiy.com/blog/${post.slug}`;
  const cancelGuide = getBlogCancelGuide(post.slug);
  const breadcrumbs = [
    { label: "Home", path: "/" },
    { label: "Blog", path: "/blog" },
    { label: post.title, path: `/blog/${post.slug}` },
  ];

  // Related posts: same tag overlap, exclude current, take up to 3
  const related = posts
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, overlap: p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, 3)
    .map((x) => x.p);

  useEffect(() => {
    trackBlogRead(post.slug, post.title);
  }, [post.slug, post.title]);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={
          post.seoTitle ?? (post.title.includes("Saveiy") || post.title.length + 9 > 60
            ? post.title
            : `${post.title} | Saveiy`)
        }
        description={post.excerpt}
        canonical={url}
        type="article"
        keywords={post.tags.join(", ")}
        jsonLd={[
          {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          datePublished: formatDateForSchema(post.date),
          dateModified: formatDateForSchema(post.lastUpdated || post.date),
          keywords: post.tags.join(", "),
          author: {
            "@type": "Person",
            name: author.name,
            jobTitle: author.jobTitle,
            url: `https://saveiy.com${author.profile}`,
            sameAs: author.sameAs,
            description: author.bio,
          },
          publisher: { "@type": "Organization", name: "Saveiy", legalName: "Corewave Innovations Pvt. Ltd.", url: "https://saveiy.com" },
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          url,
          },
          breadcrumbSchema(breadcrumbs),
          ...(post.faqs && post.faqs.length > 0 ? [{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }] : []),
        ]}
      />
      <Navbar />
      <main className="pt-28 md:pt-36 pb-20">
        <article className="max-w-3xl mx-auto px-6">
          <Breadcrumbs items={breadcrumbs} />
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground">Published {post.date} · {post.readTime} · Last updated: {post.lastUpdated || post.date}</p>
            <h1 className="mt-4 font-display text-4xl md:text-6xl tracking-tight leading-[1.02]">{post.title}</h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{post.excerpt}</p>
            <div className="mt-10 space-y-6 text-base leading-[1.75] text-foreground/85">
              {post.body.map((para, i) => {
                if (para.startsWith("### ")) {
                  return <h3 key={i} className="pt-2 font-display text-xl md:text-2xl tracking-tight text-foreground">{renderInline(para.slice(4))}</h3>;
                }
                if (para.startsWith("## ")) {
                  return <h2 key={i} className="pt-4 font-display text-2xl md:text-3xl tracking-tight text-foreground">{renderInline(para.slice(3))}</h2>;
                }
                return <p key={i}>{renderInline(para)}</p>;
              })}
            </div>

            {post.slug === "how-to-cancel-unwanted-subscriptions-india" && (
              <section className="mt-12" aria-labelledby="cancel-guides-heading">
                <h2 id="cancel-guides-heading" className="font-display text-2xl md:text-3xl tracking-tight mb-6">Cancellation guides</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {posts.filter((p) => p.slug.startsWith("how-to-cancel-") && p.slug !== post.slug).map((p) => (
                    <li key={p.slug}>
                      <Link to={`/blog/${p.slug}`} className="block h-full rounded-xl border border-border bg-background p-4 hover:border-primary/40 transition-colors">{p.title}</Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {cancelGuide && (
              <section className="mt-10 border border-border rounded-xl p-5">
                <h2 className="font-display text-xl font-semibold">Cancellation steps for {cancelGuide.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">Find instructions for each billing method together with the provider’s official help page.</p>
                <Link to={`/cancel/${cancelGuide.slug}`} className="mt-3 inline-block text-primary hover:underline">Read the {cancelGuide.name} cancellation guide</Link>
              </section>
            )}

            <aside className="mt-12 rounded-2xl border border-border bg-muted/30 p-6 md:p-8">
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground mb-4">+ explore saveiy</p>
              <div className="flex flex-wrap gap-2">
                <Link to="/product" className="inline-flex items-center rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold hover:border-primary hover:text-primary transition-colors">The Product</Link>
                <Link to="/how-it-works" className="inline-flex items-center rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold hover:border-primary hover:text-primary transition-colors">How It Works</Link>
                <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-4 py-2 text-xs font-semibold hover:bg-primary/90 transition-colors">Get the app</a>
              </div>
            </aside>

            {post.faqs && post.faqs.length > 0 && (
              <section className="mt-14" aria-labelledby="post-faq-heading">
                <h2 id="post-faq-heading" className="font-display text-2xl md:text-3xl tracking-tight mb-6">Frequently asked questions</h2>
                <div className="space-y-4">
                  {post.faqs.map((f, i) => (
                    <details key={i} className="group rounded-xl border border-border bg-background p-5 md:p-6 open:border-primary/40 transition-colors">
                      <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-display text-base md:text-lg leading-snug">
                        <span>{f.q}</span>
                        <span aria-hidden className="mt-1 text-primary transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}


            {related.length > 0 && (
              <section className="mt-14">
                <h2 className="font-display text-2xl md:text-3xl tracking-tight mb-6">Related reading</h2>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        to={`/blog/${r.slug}`}
                        className="block h-full rounded-xl border border-border bg-background p-5 hover:border-primary/40 transition-colors"
                      >
                        <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">{r.date} · {r.readTime}</p>
                        <p className="mt-2 font-display text-lg leading-snug">{r.title}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <aside className="mt-12 border-y border-border py-6" aria-labelledby="author-heading">
              <h2 id="author-heading" className="text-sm font-semibold">About the author</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{author.bio}</p>
              <Link to={author.profile} className="mt-2 inline-block text-sm text-primary hover:underline">About Rahul and the team</Link>
            </aside>

            <div className="mt-14 border-t border-border pt-8">
              <DownloadCTA location="blog_post" align="start" />
            </div>
          </div>
        </article>
      </main>

      {/* Sticky conversion banner */}
      <div className="sticky bottom-0 left-0 right-0 z-30 border-t border-border bg-background/95 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-5 md:px-8 py-3 md:py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs md:text-sm text-foreground/90 text-center sm:text-left">
            Tired of tracking expenses manually? Start optimizing your bills with Saveiy today.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-primary text-white rounded-full px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-foreground transition-colors whitespace-nowrap"
          >
            Try Saveiy Free
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default function BlogPost() {
  const { slug } = useParams();
  const redirectTo = slug && Object.prototype.hasOwnProperty.call(blogSlugRedirects, slug) ? blogSlugRedirects[slug] : undefined;
  if (redirectTo) return <Navigate to={`/blog/${redirectTo}`} replace />;
  const post = posts.find((entry) => entry.slug === slug);
  return post ? <Article post={post} /> : <NotFound />;
}

