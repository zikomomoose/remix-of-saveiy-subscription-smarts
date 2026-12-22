import { CalendarClock, Check, ChevronDown, Layers, LineChart } from "lucide-react";
import { Link } from "react-router-dom";
import DownloadCTA from "@/components/DownloadCTA";
import { landingFaqs } from "@/components/LandingFAQ";
import FeatureOrbit from "./FeatureOrbit";

const features = [
  {
    icon: Layers,
    title: "See every recurring payment.",
    description: "Find subscriptions across streaming and software, track UPI AutoPay mandates, and see what actually renews each month.",
  },
  {
    icon: CalendarClock,
    title: "Know before you’re charged.",
    description: "See upcoming payments in a billing calendar and set reminders for trials, subscriptions, and bills.",
  },
  {
    icon: LineChart,
    title: "Understand what adds up.",
    description: "See your recurring spend across currencies, spot price changes, and find payments you can review.",
  },
];

const comparison = [
  "Automatic subscription discovery",
  "UPI AutoPay mandate detection",
  "Renewal reminders and bill due-date alerts",
  "Multi-currency tracking",
  "Lower-cost alternatives in India",
  "Updates without manual entry",
];

export default function PremiumHomeSections() {
  return (
    <>
      <section id="features" className="premium-home__section premium-features" aria-labelledby="premium-features-title">
        <div className="premium-home__wrap">
          <div className="premium-home__split premium-features__intro">
            <h2 className="premium-home__display" id="premium-features-title">
              Recurring payments.<br /><em>In view.</em>
            </h2>
            <div className="premium-features__media">
              <FeatureOrbit />
              <p>Saveiy is a <Link to="/product" className="underline underline-offset-4">subscription tracker app for India</Link>. See subscriptions, UPI AutoPay and recurring bills in one place.</p>
            </div>
          </div>
          <ul className="premium-features__list">
            {features.map(({ icon: Icon, title, description }) => (
              <li key={title}>
                <Icon size={25} strokeWidth={1.35} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="compare" className="premium-home__section premium-compare" aria-labelledby="premium-compare-title">
        <div className="premium-home__wrap premium-compare__layout">
          <div>
            <h2 className="premium-home__display" id="premium-compare-title">A clearer view of <em>what’s due.</em></h2>
            <p>Saveiy keeps track of recurring payments across UPI AutoPay, cards and net banking.</p>
          </div>
          <table className="premium-compare__table">
            <caption className="sr-only">Saveiy compared with manual tracking</caption>
            <thead>
              <tr><th scope="col">Feature</th><th scope="col">Saveiy</th><th scope="col">Manual tracking</th></tr>
            </thead>
            <tbody>
              {comparison.map((feature) => (
                <tr key={feature}>
                  <th scope="row">{feature}</th>
                  <td><Check size={16} aria-hidden="true" /><span className="sr-only">Included</span></td>
                  <td><span aria-hidden="true">—</span><span className="sr-only">Manual</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="faq" className="premium-home__section premium-faq" aria-labelledby="premium-faq-title">
        <div className="premium-home__wrap premium-home__split">
          <h2 className="premium-home__display" id="premium-faq-title">Questions, <em>answered.</em></h2>
          <div className="premium-faq__list">
            {landingFaqs.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}<ChevronDown size={18} aria-hidden="true" /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="get-app" className="premium-home__section premium-download" aria-labelledby="premium-download-title">
        <div className="premium-home__wrap">
          <h2 className="premium-home__display" id="premium-download-title">Decide <em>before it renews.</em></h2>
          <p>Get Saveiy free on Android, or join the iOS waitlist.</p>
          <DownloadCTA className="premium-download__actions" location="get_app_section" align="start" />
        </div>
      </section>
    </>
  );
}
