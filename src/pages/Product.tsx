import Breadcrumbs, { breadcrumbSchema } from "@/components/Breadcrumbs";
import Seo from "@/components/Seo";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Bell, Search, LineChart, Wallet, ShieldCheck, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DownloadCTA from "@/components/DownloadCTA";

const breadcrumbs = [{ label: "Home", path: "/" }, { label: "Product", path: "/product" }];

const features = [
  {
    icon: Search,
    eyebrow: "01 / detection",
    title: "Find your recurring payments.",
    body: "Detect subscriptions and recurring charges from payment-related SMS and emails, including UPI AutoPay and card renewals.",
    guide: "/blog/how-to-track-all-your-subscriptions-in-one-place",
    linkLabel: "How to track subscriptions in one place",
  },
  {
    icon: Bell,
    eyebrow: "02 / alerts",
    title: "Know when renewals are due.",
    body: "See upcoming subscription renewals and free trial end dates. Get reminders before the next charge.",
    guide: "/blog/free-trial-countdown-reminder",
    linkLabel: "Guide to free trial reminders",
  },
  {
    icon: LineChart,
    eyebrow: "03 / spending",
    title: "See what adds up.",
    body: "View your monthly recurring spending by category so you know what your subscriptions and bills cost.",
    guide: "/blog/monthly-bill-tracking-calendar",
    linkLabel: "Guide to monthly bill calendars",
  },
  {
    icon: Zap,
    eyebrow: "04 / alternatives",
    title: "Find lower-cost alternatives.",
    body: "Explore alternative services and plans that may cost less, including options for India.",
    guide: "/alternatives",
    linkLabel: "Explore subscription alternatives",
  },
  {
    icon: ShieldCheck,
    eyebrow: "05 / trust",
    title: "Track without bank credentials.",
    body: "Saveiy never asks for your UPI PIN, net-banking password or card number and cannot move money.",
    guide: "/blog/track-subscriptions-without-linking-bank-account",
    linkLabel: "How tracking works without bank credentials",
  },
  {
    icon: Wallet,
    eyebrow: "06 / UPI AutoPay",
    title: "Keep track of UPI AutoPay.",
    body: "See recurring UPI payments detected from billing messages and review the merchant or payment app when you want to manage a mandate.",
    guide: "/blog/find-active-upi-autopay-mandates",
    linkLabel: "How to find active UPI AutoPay mandates",
  },
];

const Product = () => (
  <div className="min-h-screen bg-background">
    <Seo
      title="Subscription Tracker App in India | Saveiy"
      description="Track subscriptions, UPI AutoPay payments and recurring bills from SMS and email. See renewal dates and get alerts with Saveiy, free on Android in India."
      canonical="https://saveiy.com/product"
      jsonLd={breadcrumbSchema(breadcrumbs)}
    />
    <Navbar />
    <main className="pt-28 md:pt-36">
      <section className="max-w-6xl mx-auto px-6 md:px-12">
        <Breadcrumbs items={breadcrumbs} />
        <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary mb-5">+ the product</p>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.95] max-w-4xl">
          A subscription tracker app <span className="text-primary">built for India.</span>
        </h1>
        <p className="mt-8 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Saveiy is a subscription tracker app in India that detects recurring payments from payment-related SMS and emails. See UPI AutoPay payments, app subscriptions, upcoming renewal dates and recurring bills in one place.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-12 mt-20 md:mt-28">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl border border-border bg-card p-7 md:p-9 hover:border-primary/40 hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between">
                <f.icon size={20} className="text-primary" />
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground">{f.eyebrow}</span>
              </div>
              <h3 className="mt-6 font-display text-2xl md:text-3xl tracking-tight leading-tight">{f.title}</h3>
              <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">{f.body}</p>
                <Link to={f.guide} className="mt-4 inline-block text-sm font-semibold text-primary underline underline-offset-4 hover:text-primary/80">
                  {f.linkLabel}
                </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-ink text-white mt-28 py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl md:text-6xl tracking-tight">Ready to stop the leaks?</h2>
          <DownloadCTA location="product_page" align="start" className="mt-10" />
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Product;
