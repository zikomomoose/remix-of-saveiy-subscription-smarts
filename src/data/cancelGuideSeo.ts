import type { CancelGuide } from "./cancelGuides";

// Concise search titles and expanded descriptions for the cancellation guides.
const metaNames: Record<string, string> = {
  "google-one": "Google One & AI Pro",
  "utility-bills": "Utility Bill AutoPay",
  "investments": "SIPs and Investment Payments",
  "tinder": "Tinder Premium",
  "naukri": "Naukri Paid Services",
  "zoho": "Zoho Subscriptions",
  "airtel": "Airtel Plans & AutoPay",
  "jio": "Jio Plans & AutoPay",
  "cosmofeed": "Cosmofeed or SuperProfile",
  "icici-direct": "ICICI Direct Plans",
  "meta-verified": "Meta Verified",
  "sharechat-moj": "ShareChat or Moj",
  "linkedin-premium-company-page": "LinkedIn Page Premium",
  "paisabazaar": "Paisabazaar Paid Plans",
  "qr-code-generator": "Bitly QR Code Generator"
};

const metaDescriptions: Record<string, string> = {
  "namecheap": "Turn off Namecheap auto-renewal for your domain or hosting service. Learn where to find each renewal setting and how to avoid another charge.",
  "stage": "Cancel your STAGE subscription in the app under Manage Subscription. Learn when access ends and how to contact STAGE support for cancellation help.",
  "splitwise-pro": "Cancel Splitwise Pro on the web, in the app or via your app store at least 24 hours before billing. Find out how to request a refund if eligible.",
  "cutshort": "Cancel your Cutshort hiring plan from the account's pricing or billing page before renewal. Learn how to contact support if the option is missing.",
  "supabase": "Downgrade your Supabase organisation to the Free plan in Billing. Find out how to manage AWS Marketplace billing, preview branches and excess usage.",
  "msg91": "Cancel an MSG91 service subscription from Billing in the dashboard. Find steps for WhatsApp or RCS, and how to contact support for other services.",
  "coursera": "Cancel Coursera or Coursera Plus from Purchases on the website or through your app store. Learn when access ends and where to request a refund.",
  "clickastro": "Cancel Clickastro by emailing support with your registered email and order details. Learn how to stop recurring mandates and request a refund.",
  "qr-code-generator": "Cancel Bitly QR Code Generator under Account and Billing before renewal. Find the cancellation steps and when dynamic QR codes may stop working.",
  "aisensy": "Cancel your AiSensy plan under Manage, Billings & Usage. Learn what happens to your paid access, WhatsApp conversation credits and API number.",
  "ubersuggest": "Cancel Ubersuggest or downgrade to the free plan in your account settings. Learn how to contact support before renewal and check refund rules.",
  "whop": "Cancel a Whop membership from Profile and Orders, or Manage Orders in the app. Learn when access ends and how the creator's refund policy applies.",
  "angel-one": "Cancel an Angel One subscription plan by raising a support ticket. Find the plan in the app, learn when benefits end and how refunds may apply.",
  "calendly": "Cancel a Calendly paid plan by downgrading to Free in Billing. Find out when paid features end, what happens to booked events and who can cancel.",
  "keyword-com": "Cancel Keyword.com from account settings or email support before renewal. Learn when access ends, how long data is kept and its refund policy."
};

export function cancelGuideSeo(guide: CancelGuide) {
  const name = metaNames[guide.slug] || guide.name;
  return {
    title: `How to Cancel ${name}${guide.kind === "service" ? " in India" : ""} | Saveiy`,
    description: metaDescriptions[guide.slug] || guide.summary,
  };
}
