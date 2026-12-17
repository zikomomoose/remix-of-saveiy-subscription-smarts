import { ArrowUpRight, CalendarClock, Layers3, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import DownloadCTA from "@/components/DownloadCTA";
import { landingFaqs } from "@/components/LandingFAQ";

const features = [
  {
    icon: Layers3,
    label: "Discovery",
    title: "Find what keeps charging.",
    description: "Bring streaming plans, software subscriptions, UPI AutoPay mandates and recurring bills into one view.",
  },
  {
    icon: CalendarClock,
    label: "Reminders",
    title: "See the next payment coming.",
    description: "Check upcoming dates and amounts, and get a reminder before a free trial or a recurring payment renews.",
  },
  {
    icon: SlidersHorizontal,
    label: "Spending insights",
    title: "Review what you’re paying for.",
    description: "Spot recurring costs and price changes, then review your subscriptions and available alternatives.",
  },
];

const comparisons = [
  { label: "Find subscriptions and UPI AutoPay mandates", saveiy: "Automatic discovery", manual: "Enter each payment" },
  { label: "Remember dates and free trials", saveiy: "Renewal reminders", manual: "Set reminders yourself" },
  { label: "Review recurring costs", saveiy: "Upcoming amounts and spending trends", manual: "Update your own totals" },
];

export default function EditorialSections() {
  return (
    <>
      <section className="homepage-section homepage-features" id="features" aria-labelledby="features-heading">
        <div className="homepage-frame">
          <div className="homepage-heading">
            <p className="homepage-eyebrow">What Saveiy does</p>
            <h2 id="features-heading">Know what you’re <em>paying for.</em></h2>
            <p>From streaming subscriptions to utility bills, know what renews, when it comes due and what it costs.</p>
          </div>
          <div className="homepage-feature-grid">
            {features.map(({ icon: Icon, label, title, description }) => (
              <article className="homepage-feature" key={label}>
                <div className="homepage-feature__label">
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  {label}
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <Link className="homepage-link" to="/product">
            Explore Saveiy <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="homepage-section homepage-compare" id="compare" aria-labelledby="compare-heading">
        <div className="homepage-frame homepage-compare__layout">
          <div className="homepage-heading">
            <p className="homepage-eyebrow">Recurring payments</p>
            <h2 id="compare-heading">One place to <em>keep track.</em></h2>
            <p>Saveiy brings payment dates and amounts together, so you can review what’s coming up before you’re charged.</p>
            <Link className="homepage-link" to="/how-it-works">
              How it works <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <table className="homepage-table">
            <caption className="sr-only">Compare Saveiy with tracking recurring payments manually</caption>
            <thead>
              <tr>
                <th scope="col">Task</th>
                <th scope="col">Saveiy</th>
                <th scope="col">Manual tracking</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map(({ label, saveiy, manual }) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{saveiy}</td>
                  <td>{manual}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="homepage-section homepage-faq" id="faq" aria-labelledby="faq-heading">
        <div className="homepage-frame homepage-faq__layout">
          <div className="homepage-heading">
            <p className="homepage-eyebrow">FAQ</p>
            <h2 id="faq-heading">A few things <em>to know.</em></h2>
          </div>
          <div>
            {landingFaqs.map(({ q, a }) => (
              <details className="homepage-question" key={q}>
                <summary><span>{q}</span></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="homepage-section homepage-download" id="get-app" aria-labelledby="download-heading">
        <div className="homepage-frame">
          <div className="homepage-heading">
            <p className="homepage-eyebrow">Live on Android</p>
            <h2 id="download-heading">Decide <em>before it renews.</em></h2>
            <p>Get Saveiy on Google Play. If you use an iPhone, join the iOS waitlist.</p>
          </div>
          <DownloadCTA location="get_app_section" align="start" showQrCard />
        </div>
      </section>
    </>
  );
}
