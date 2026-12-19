// Cancel guides shown at /cancel and /cancel/:slug.
// Steps come from each provider's official help page (see `source`).
// The Saveiy app links here with /cancel?app=<app name>; `aliases` map app names to a guide.

export type CancelMethod = { title: string; steps: string[] };

export type CancelGuide = {
  slug: string;
  name: string;
  kind: "service" | "payment";
  category: string;
  aliases: string[];
  summary: string;
  methods: CancelMethod[];
  notes: string[];
  refund?: string;
  source?: { label: string; url: string };
  blogSlug?: string;
  lastChecked: string;
};

import { morePaymentGuides, moreServiceGuides, extraAliases } from "./cancelGuidesMore";
import { moreServiceGuides2 } from "./cancelGuidesMore2";

const CHECKED = "9 Dec 2026";

// ── How you pay (works for any service) ─────────────────────────────────────
const paymentGuides: CancelGuide[] = [
  {
    slug: "upi-autopay",
    name: "UPI AutoPay",
    kind: "payment",
    category: "Payment method",
    aliases: ["UPI AutoPay", "UPI Mandate", "AutoPay"],
    summary:
      "If a service charges you through UPI AutoPay, revoking the mandate in your UPI app stops future debits. Cancel inside the service too, so it doesn't keep your plan active or try another payment method.",
    methods: [
      {
        title: "In your UPI app (PhonePe, Google Pay, Paytm, BHIM or your bank's app)",
        steps: [
          "Open the UPI app you used when you approved the AutoPay.",
          "Find the AutoPay or Mandates section (usually under your profile or Payments).",
          "Select the merchant you want to stop.",
          "Tap Cancel, Revoke or Delete AutoPay and confirm with your UPI PIN.",
        ],
      },
    ],
    notes: [
      "Revoking a mandate stops the payment, not the account. Cancel the plan with the service as well.",
      "Some services end your plan as soon as the mandate is revoked, even mid-cycle. If you want to use what you've paid for, cancel auto-renewal in the service first and revoke the mandate after.",
      "Never revoke a loan EMI mandate to stop paying a loan. Missed EMIs are reported as defaults.",
    ],
    blogSlug: "how-to-cancel-upi-autopay",
    lastChecked: CHECKED,
  },
  {
    slug: "google-play",
    name: "Google Play subscriptions",
    kind: "payment",
    category: "Payment method",
    aliases: ["Google Play"],
    summary:
      "If you subscribed inside an Android app, Google Play bills you and the subscription must be cancelled in Google Play. Uninstalling the app does not cancel it.",
    methods: [
      {
        title: "On your Android phone",
        steps: [
          "Open the Play Store and make sure you're signed in to the Google account that pays.",
          "Tap your profile picture, then Payments & subscriptions, then Subscriptions.",
          "Select the subscription and tap Cancel subscription.",
          "Follow the prompts to confirm.",
        ],
      },
      {
        title: "On a computer",
        steps: [
          "Go to play.google.com and sign in with the paying account.",
          "Open Payments & subscriptions, then Subscriptions.",
          "Click Manage next to the subscription, then Cancel subscription.",
        ],
      },
    ],
    notes: [
      "Uninstalling the app does not cancel the subscription.",
      "Subscriptions bought on the service's own website or another app store are not in Google Play. Cancel those with the service.",
    ],
    source: { label: "Google Play Help", url: "https://support.google.com/googleplay/answer/7018481" },
    blogSlug: "how-to-cancel-subscription-on-google-play",
    lastChecked: CHECKED,
  },
  {
    slug: "app-store",
    name: "Apple App Store subscriptions",
    kind: "payment",
    category: "Payment method",
    aliases: ["Apple", "App Store", "iTunes"],
    summary:
      "If you subscribed inside an iPhone or iPad app, Apple bills you. The service itself can't cancel or refund it, so cancel it in your Apple account.",
    methods: [
      {
        title: "On your iPhone or iPad",
        steps: [
          "Open the Settings app and tap your name.",
          "Tap Subscriptions.",
          "Select the subscription and tap Cancel Subscription.",
        ],
      },
    ],
    notes: [
      "Deleting the app or your account with the service does not cancel an Apple subscription.",
      "Refunds for App Store purchases are requested from Apple at reportaproblem.apple.com.",
    ],
    source: { label: "Apple Support", url: "https://support.apple.com/en-in/118428" },
    lastChecked: CHECKED,
  },
  {
    slug: "card-autopay",
    name: "Card auto-debit (e-mandate)",
    kind: "payment",
    category: "Payment method",
    aliases: ["Card AutoPay", "Standing Instruction", "E-mandate"],
    summary:
      "Recurring card payments in India run on an e-mandate registered with your card issuer. Cancel the plan with the service first, then remove the mandate if charges continue.",
    methods: [
      {
        title: "Stop the card mandate",
        steps: [
          "Cancel the plan in the service's account or billing settings.",
          "Open your bank's app or net banking and look for e-mandates, standing instructions or recurring payments on the card.",
          "Select the merchant and cancel the mandate.",
          "If you can't find it, call your card issuer's customer care and ask them to cancel the recurring mandate for that merchant.",
        ],
      },
    ],
    notes: [
      "Blocking or replacing your card does not always cancel the plan, and some merchants can still retry. Cancel with the merchant as well.",
      "Keep the cancellation confirmation email in case you need to dispute a later charge.",
    ],
    lastChecked: CHECKED,
  },
  {
    slug: "bank-mandate",
    name: "Bank mandate (NACH / e-NACH)",
    kind: "payment",
    category: "Payment method",
    aliases: ["NACH", "eNACH", "ECS"],
    summary:
      "NACH and e-NACH mandates let a company debit your bank account directly, often for insurance premiums, SIPs and loans. You can cancel one through the company or your bank.",
    methods: [
      {
        title: "Cancel the mandate",
        steps: [
          "Ask the company that set up the mandate to cancel it, and get the request in writing (email or ticket number).",
          "Or open your bank's net banking or app and look for Mandates, e-NACH or Standing instructions, then cancel it there.",
          "If neither option works, visit your branch and submit a mandate cancellation request.",
          "Check your next statement to confirm no further debit.",
        ],
      },
    ],
    notes: [
      "Cancelling a mandate does not end a contract. For loans and insurance, read the loan and insurance guides first.",
    ],
    lastChecked: CHECKED,
  },
  {
    slug: "insurance-renewal",
    name: "Insurance auto-renewal",
    kind: "payment",
    category: "Insurance",
    aliases: ["Insurance", "Policybazaar", "Health Insurance", "Life Insurance"],
    summary:
      "Insurance premiums usually renew through UPI AutoPay, a card mandate or NACH. To stop a renewal, tell the insurer (or the platform you bought from) and then remove the mandate.",
    methods: [
      {
        title: "Stop the renewal",
        steps: [
          "Contact the insurer, or the platform you bought from (for example Policybazaar), and ask to stop auto-renewal. Keep the ticket or email.",
          "Remove the payment mandate: UPI AutoPay in your UPI app, card e-mandate with your bank, or NACH with your bank.",
          "Before the old policy lapses, make sure you have the cover you need from elsewhere.",
        ],
      },
    ],
    notes: [
      "If a health policy lapses you can lose waiting-period credit and no-claim bonus. Porting to another insurer keeps them, so compare that before letting a policy lapse.",
      "A newly bought policy has a free-look period, during which you can return it for a refund minus some charges. The exact period is in your policy document.",
      "For life insurance, stopping premiums can lapse the policy or turn it into a paid-up policy. Check your policy terms first.",
    ],
    lastChecked: CHECKED,
  },
  {
    slug: "loan-emi",
    name: "Loan EMIs",
    kind: "payment",
    category: "Loans",
    aliases: ["Loan", "EMI"],
    summary:
      "A loan EMI is not a subscription and can't simply be cancelled. Revoking the EMI mandate only causes missed payments, late fees and a lower credit score. To stop EMIs, close the loan.",
    methods: [
      {
        title: "Stop EMIs the right way",
        steps: [
          "Ask the lender for the foreclosure (full prepayment) amount and any charges.",
          "Pay it and get a No Objection Certificate (NOC) or loan closure letter.",
          "Make sure the lender cancels the EMI mandate. If a debit still happens, share the closure letter with your bank and ask them to cancel the mandate.",
        ],
      },
    ],
    notes: [
      "Don't revoke an active loan mandate to stop paying. Missed EMIs are reported to credit bureaus.",
      "Keep the closure letter safely. You may need it to correct your credit report.",
    ],
    lastChecked: CHECKED,
  },
];

// ── Services ───────────────────────────────────────────────────────────────
const serviceGuides: CancelGuide[] = [
  {
    slug: "netflix",
    name: "Netflix",
    kind: "service",
    category: "Streaming",
    aliases: ["Netflix"],
    summary: "Cancel Netflix from your account on the website. You keep watching until the end of the period you've paid for.",
    methods: [
      {
        title: "On the website or app",
        steps: [
          "Sign in at netflix.com and open Account, then Manage membership.",
          "Select Cancel, then Finish Cancellation.",
          "Netflix emails a confirmation to your account address.",
        ],
      },
    ],
    notes: [
      "Signing out or deleting the app does not cancel your membership.",
      "If you don't see a cancel option, you're billed by a partner such as Apple or a telecom plan. Cancel with them.",
      "If you pay by UPI AutoPay, also revoke the mandate in your UPI app after cancelling.",
    ],
    refund: "Netflix doesn't refund the rest of the current period. Access continues until it ends.",
    source: { label: "Netflix Help Center", url: "https://help.netflix.com/en/node/407" },
    blogSlug: "how-to-cancel-netflix",
    lastChecked: CHECKED,
  },
  {
    slug: "amazon-prime",
    name: "Amazon Prime",
    kind: "service",
    category: "Shopping & Streaming",
    aliases: ["Amazon Prime", "Prime Video", "Amazon Prime Video", "Prime Lite"],
    summary: "End Prime from the Prime membership page on amazon.in. Annual members who haven't used Prime since the last charge get a full refund.",
    methods: [
      {
        title: "On amazon.in or the Amazon app",
        steps: [
          "Open Your Account, then Prime (or the Prime membership page).",
          "Select End membership.",
          "Follow the prompts to confirm.",
        ],
      },
      {
        title: "If you joined through Google Play",
        steps: ["Cancel it in Google Play subscriptions. Amazon can't cancel Play billing for you."],
      },
    ],
    notes: [
      "Memberships bought through Bharat Connect or a banking app can't be cancelled and simply end at the end of the term.",
    ],
    refund: "Annual plan: full refund if you haven't made eligible purchases or used Prime benefits since the last charge.",
    source: { label: "Amazon.in Help", url: "https://www.amazon.in/gp/help/customer/display.html?nodeId=GTJQ7QZY7QL2HK4Y" },
    blogSlug: "how-to-cancel-amazon-prime",
    lastChecked: CHECKED,
  },
  {
    slug: "spotify",
    name: "Spotify Premium",
    kind: "service",
    category: "Music",
    aliases: ["Spotify", "Spotify Premium"],
    summary: "Cancel Spotify Premium from your account page on the website. Premium stays until your next billing date, then your account becomes free.",
    methods: [
      {
        title: "On the website",
        steps: [
          "Sign in at spotify.com and open your account page.",
          "Under your plan, choose Cancel plan (or Change plan, then Cancel Premium).",
          "Confirm the cancellation.",
        ],
      },
    ],
    notes: [
      "If you pay through a mobile or internet provider, cancel with that company.",
      "On Family or Duo plans only the plan manager can cancel. Leaving the plan doesn't cancel it.",
      "Still charged on a free account? You probably have Premium on another Spotify account.",
    ],
    source: { label: "Spotify Support", url: "https://support.spotify.com/in-en/article/cancel-premium/" },
    blogSlug: "how-to-cancel-spotify-premium",
    lastChecked: CHECKED,
  },
  {
    slug: "youtube-premium",
    name: "YouTube Premium",
    kind: "service",
    category: "Streaming",
    aliases: ["YouTube", "YouTube Premium", "YouTube Music", "YouTube Music Premium"],
    summary: "Cancel YouTube Premium or YouTube Music Premium from Paid memberships. Benefits continue until the end of the billing period.",
    methods: [
      {
        title: "On a computer",
        steps: [
          "Go to youtube.com/paid_memberships.",
          "Click Manage membership, then Deactivate.",
          "Click Yes, cancel.",
        ],
      },
      {
        title: "On Android",
        steps: ["In the YouTube app, tap your profile picture, then Paid memberships, and cancel the membership."],
      },
    ],
    notes: [
      "If you joined from the iPhone app, cancel in your Apple account. If it's through Google Play, cancel in Google Play.",
      "If you got Premium through a Google One plan, cancel any separate Premium subscription to avoid paying twice.",
      "Monthly plans can be paused instead of cancelled. Annual plans can't.",
    ],
    refund: "No refund for the rest of the period. For an immediate cancellation with refund, contact YouTube support.",
    source: { label: "YouTube Help", url: "https://support.google.com/youtube/answer/6308278" },
    blogSlug: "how-to-cancel-youtube-premium",
    lastChecked: CHECKED,
  },
  {
    slug: "google-one",
    name: "Google One (incl. Google AI Pro)",
    kind: "service",
    category: "Storage & AI",
    aliases: ["Google One", "Google AI Pro", "Google AI Premium", "Gemini Advanced", "Google One AI Premium"],
    summary: "Cancel Google One storage or Google AI plans from Google One settings. You keep the storage and benefits until the billing cycle ends.",
    methods: [
      {
        title: "On a computer",
        steps: ["Go to one.google.com and open Settings.", "Choose Cancel membership and confirm."],
      },
      {
        title: "On Android",
        steps: ["Open the Google One app, open the menu, then Settings.", "Tap Cancel membership."],
      },
      {
        title: "If you subscribed through the App Store",
        steps: ["Cancel in Settings → your name → Subscriptions → Google One on your iPhone."],
      },
    ],
    notes: [
      "If you can't find the subscription, check you're signed in to the Google account that pays.",
      "With Pixel Pass, you also need to cancel Pixel Pass.",
      "If someone else manages your family plan, ask them to cancel or leave the family group.",
    ],
    refund: "Generally no refund. In some regions you can end immediately with a partial refund.",
    source: { label: "Google One Help", url: "https://support.google.com/googleone/answer/9056360" },
    blogSlug: "how-to-cancel-google-one",
    lastChecked: CHECKED,
  },
  {
    slug: "chatgpt",
    name: "ChatGPT Plus / Pro",
    kind: "service",
    category: "AI",
    aliases: ["ChatGPT", "ChatGPT Plus", "ChatGPT Pro", "OpenAI"],
    summary: "Cancel ChatGPT where you subscribed: in ChatGPT settings on the web, in Google Play, or in your Apple account. Cancel at least 24 hours before the billing date.",
    methods: [
      {
        title: "Subscribed on chatgpt.com",
        steps: [
          "Sign in on the web and click your profile icon, then Settings.",
          "Open Billing.",
          "Under Cancel plan, select Cancel.",
        ],
      },
      {
        title: "Subscribed on Android",
        steps: ["Cancel in Play Store → Payments & subscriptions → Subscriptions → ChatGPT."],
      },
      {
        title: "Subscribed on iPhone",
        steps: ["Cancel in Settings → your name → Subscriptions → ChatGPT."],
      },
    ],
    notes: [
      "Uninstalling the app or deleting your account does not cancel an App Store subscription.",
      "Paid features stay until the end of the current billing period.",
      "For a team workspace, ask the workspace owner to cancel.",
    ],
    refund: "No automatic refund. Web and Google Play refunds go through OpenAI support; App Store refunds through Apple.",
    source: { label: "OpenAI Help Center", url: "https://help.openai.com/en/articles/7232927-canceling-your-chatgpt-subscription" },
    blogSlug: "how-to-cancel-chatgpt-plus",
    lastChecked: CHECKED,
  },
  {
    slug: "claude",
    name: "Claude Pro / Max",
    kind: "service",
    category: "AI",
    aliases: ["Claude", "Claude Pro", "Claude Max", "Anthropic"],
    summary: "Cancel Claude from Settings → Billing. Your plan stays active until the end of the billing period. Cancel at least 24 hours before the billing date.",
    methods: [
      {
        title: "On the web or desktop app",
        steps: [
          "Click your name or initials in the lower left and choose Settings.",
          "Open Billing and click Cancel.",
        ],
      },
      {
        title: "Subscribed in the iPhone app",
        steps: ["Open the menu, go to Billing, tap Manage subscription and follow the prompts."],
      },
      {
        title: "Subscribed in the Android app",
        steps: ["Open the menu, go to Billing, tap Manage subscriptions and cancel in Google Play."],
      },
    ],
    notes: ["Requesting a refund does not cancel your plan. Cancel separately."],
    refund: "Refund requests go through Claude support (Help menu). App Store refunds through Apple.",
    source: { label: "Claude Help Center", url: "https://support.claude.com/en/articles/8325617-cancel-your-pro-max-or-ultra-subscription" },
    lastChecked: CHECKED,
  },
  {
    slug: "perplexity",
    name: "Perplexity Pro",
    kind: "service",
    category: "AI",
    aliases: ["Perplexity", "Perplexity Pro"],
    summary: "Cancel Perplexity Pro in Account settings on the web, or in the app store if you subscribed through one.",
    methods: [
      {
        title: "On the web",
        steps: [
          "Open Account settings.",
          "Under Your subscription, click Manage.",
          "Choose Cancel subscription.",
        ],
      },
      {
        title: "Subscribed through Google Play or the App Store",
        steps: ["Cancel in that store's subscriptions page. Perplexity's settings won't show a cancel option."],
      },
    ],
    notes: [
      "Deleting your account does not end the subscription. Cancel first.",
      "No cancel option? Check you're signed in to the account that pays, or contact support from the Help Center chat.",
    ],
    refund: "Short refund windows apply (shown on the cancellation confirmation page).",
    source: { label: "Perplexity Help Center", url: "https://www.perplexity.ai/help-center/en/articles/10354283-canceling-a-subscription" },
    lastChecked: CHECKED,
  },
  {
    slug: "supergrok",
    name: "SuperGrok",
    kind: "service",
    category: "AI",
    aliases: ["Grok", "SuperGrok", "Grok xAI", "xAI"],
    summary: "Cancel SuperGrok where you subscribed: on grok.com, in Google Play, or in your Apple account. Access continues until the end of the billing period.",
    methods: [
      {
        title: "Subscribed on grok.com",
        steps: [
          "Sign in at grok.com and open the billing or subscription page.",
          "Choose Manage subscription and cancel.",
          "If the button doesn't respond, try an incognito window or turn off ad blockers.",
        ],
      },
      {
        title: "Subscribed through Google Play or the App Store",
        steps: ["Cancel in that store's subscriptions page."],
      },
    ],
    notes: [
      "X Premium (on X) is a separate subscription and is cancelled separately.",
      "A SuperGrok plan linked through Grok Bot or Cursor is cancelled on its own.",
    ],
    refund: "Cancelling doesn't refund a charge already made. Refunds on individual plans are reviewed case by case.",
    source: { label: "Grok Help", url: "https://grok.com/help/account-and-billing/how-do-i-cancel-or-manage-my-supergrok-subscription" },
    lastChecked: CHECKED,
  },
  {
    slug: "linkedin-premium",
    name: "LinkedIn Premium",
    kind: "service",
    category: "Career",
    aliases: ["LinkedIn", "LinkedIn Premium"],
    summary: "Cancel LinkedIn Premium from your Premium subscription settings at least one day before the billing date. You keep Premium until the end of the billing cycle.",
    methods: [
      {
        title: "Bought on LinkedIn",
        steps: [
          "Open your Premium features page.",
          "Open the option to manage your Premium subscription and choose Cancel subscription.",
          "Follow the prompts to confirm.",
        ],
      },
      {
        title: "Bought on Android (Google Play)",
        steps: ["Cancel on LinkedIn as above, or in Play Store → Payments & subscriptions → Subscriptions."],
      },
      {
        title: "Bought on iPhone",
        steps: ["Cancel in Settings → your name → Subscriptions → LinkedIn. LinkedIn can't cancel it for you."],
      },
    ],
    notes: ["Your account goes back to free Basic and keeps your profile and connections."],
    refund: "Usually refundable within 7 days of the charge if Premium wasn't used.",
    source: { label: "LinkedIn Help", url: "https://www.linkedin.com/help/linkedin/answer/a545578" },
    blogSlug: "how-to-cancel-linkedin-premium",
    lastChecked: CHECKED,
  },
  {
    slug: "amazon-music-unlimited",
    name: "Amazon Music Unlimited",
    kind: "service",
    category: "Music",
    aliases: ["Amazon Music", "Amazon Music Unlimited"],
    summary: "Cancel Amazon Music Unlimited from Your Amazon Music Settings. You keep access until the end of the billing period.",
    methods: [
      {
        title: "On the Amazon website",
        steps: [
          "Open Your Amazon Music Settings.",
          "In the Amazon Music Unlimited section, select Cancel next to the renewal details.",
          "Confirm the cancellation.",
        ],
      },
    ],
    notes: [
      "If you signed up through Apple, Google Play or a mobile carrier, cancel with them.",
      "Eligible monthly plans can be paused instead.",
    ],
    source: { label: "Amazon Help", url: "https://www.amazon.com/gp/help/customer/display.html?nodeId=GCRZL3F2UZMNP3T3" },
    lastChecked: CHECKED,
  },
  {
    slug: "audible",
    name: "Audible",
    kind: "service",
    category: "Audiobooks",
    aliases: ["Audible"],
    summary: "Cancel Audible on the website, not in the app. Use your credits first, because unused credits are lost.",
    methods: [
      {
        title: "On audible.in",
        steps: [
          "Open the menu (or your name at the top on a computer).",
          "Choose View membership details.",
          "Select Cancel membership, then Continue to cancel.",
        ],
      },
    ],
    notes: [
      "Deleting the app does not cancel the membership.",
      "Titles you bought stay in your library. Unused credits and Plus Catalogue access end with the membership.",
      "You can also stop the recurring payment through your bank's net banking.",
    ],
    refund: "No refund of fees already paid.",
    source: { label: "Audible Help", url: "https://www.audible.in/help/article/cancel-membership" },
    lastChecked: CHECKED,
  },
  {
    slug: "github-copilot",
    name: "GitHub Copilot",
    kind: "service",
    category: "Developer tools",
    aliases: ["GitHub", "GitHub Copilot", "GitHub Pro"],
    summary: "Cancel Copilot from GitHub settings. You keep access until the billing cycle ends, then move to Copilot Free.",
    methods: [
      {
        title: "Cancel Copilot",
        steps: [
          "On github.com, open Settings, then the GitHub Copilot section.",
          "Use the Manage subscription menu and choose Cancel.",
        ],
      },
      {
        title: "Downgrade GitHub Pro",
        steps: ["In Settings → Billing, under Current plan, choose Downgrade to Free."],
      },
    ],
    notes: [
      "Copilot and GitHub Pro are separate. Cancelling one doesn't cancel the other.",
      "Copilot seats from an organisation are managed by the organisation.",
    ],
    refund: "Unused time isn't refunded.",
    source: { label: "GitHub Docs", url: "https://docs.github.com/en/copilot/how-tos/manage-your-account/view-and-change-your-copilot-plan" },
    lastChecked: CHECKED,
  },
  {
    slug: "canva",
    name: "Canva Pro",
    kind: "service",
    category: "Design",
    aliases: ["Canva", "Canva Pro"],
    summary: "Cancel Canva Pro from Settings → Billing. Pro features stay until the billing period ends, and your designs are kept.",
    methods: [
      {
        title: "On the website",
        steps: [
          "Open Settings, then Billing.",
          "Under your plan, choose Cancel plan.",
          "Follow the prompts. Canva emails a confirmation.",
        ],
      },
      {
        title: "Subscribed through Google Play or the App Store",
        steps: ["Cancel in that store. Canva can't cancel it for you."],
      },
    ],
    notes: [
      "Team plans can only be cancelled by an owner or admin.",
      "Cancelling your card doesn't cancel the plan.",
      "Eligible plans can be paused for 3 months instead.",
    ],
    source: { label: "Canva Help Center", url: "https://www.canva.com/help/cancel-canva-plan/" },
    blogSlug: "how-to-cancel-canva-pro",
    lastChecked: CHECKED,
  },
  {
    slug: "microsoft-365",
    name: "Microsoft 365",
    kind: "service",
    category: "Productivity",
    aliases: ["Microsoft 365", "Office 365", "Microsoft"],
    summary: "Cancel Microsoft 365 at account.microsoft.com/services, signed in with the account that bought it. Cancel more than 2 days before the billing date.",
    methods: [
      {
        title: "Bought from Microsoft",
        steps: [
          "Go to account.microsoft.com/services and sign in with the account that bought the plan.",
          "Choose Manage on Microsoft 365, then Cancel subscription.",
        ],
      },
      {
        title: "Bought through Google Play, the App Store or a retailer",
        steps: ["Cancel with that store or retailer. Microsoft can't cancel it."],
      },
    ],
    notes: [
      "If you see Turn on recurring billing instead of Cancel, it's already set to expire.",
      "Storage drops to the free allowance. Files above the limit may be deleted after 6 months.",
      "Work or school accounts are managed by your IT admin.",
    ],
    refund: "Usually refundable within 30 days of first purchase or before the first renewal, whichever is sooner.",
    source: { label: "Microsoft Support", url: "https://support.microsoft.com/en-us/accounts-billing/subscriptions/cancel-a-microsoft-365-subscription" },
    blogSlug: "how-to-cancel-microsoft-365",
    lastChecked: CHECKED,
  },
  {
    slug: "adobe",
    name: "Adobe Creative Cloud",
    kind: "service",
    category: "Design",
    aliases: ["Adobe", "Adobe Creative Cloud", "Adobe Photoshop", "Adobe Acrobat", "Adobe Express"],
    summary: "Cancel Adobe plans from your Adobe account. Annual plans paid monthly can have an early termination fee, so check before you cancel.",
    methods: [
      {
        title: "Bought from Adobe",
        steps: [
          "Sign in to your Adobe account and open your plan's management page.",
          "Choose the option to cancel your plan.",
          "Give a reason and confirm. Look for Adobe's confirmation email.",
        ],
      },
      {
        title: "Bought from a store (App Store, Google Play, Amazon)",
        steps: ["Cancel with that store."],
      },
    ],
    notes: [
      "You can't cancel while a payment is processing or failing. Wait 24 hours and try again.",
      "Storage drops to the free limit after cancelling, so move your files first.",
    ],
    refund: "Full refund within 14 days of first purchase. After that, annual plans paid monthly may charge an early termination fee.",
    source: { label: "Adobe Help", url: "https://helpx.adobe.com/manage-account/using/cancel-subscription.html" },
    blogSlug: "how-to-cancel-adobe-creative-cloud",
    lastChecked: CHECKED,
  },
  {
    slug: "calendly",
    name: "Calendly",
    kind: "service",
    category: "Productivity",
    aliases: ["Calendly"],
    summary: "Calendly has no separate cancel button. You cancel a paid plan by downgrading to Free from Billing.",
    methods: [
      {
        title: "On the website",
        steps: [
          "Open Billing (in Settings or the Admin Center).",
          "Choose Change plan, then Upgrade/Downgrade.",
          "Select the Free plan and confirm.",
        ],
      },
    ],
    notes: [
      "Paid features stay until the billing period ends. Booked events are kept.",
      "On Team or Enterprise plans, an admin has to do this.",
      "If you subscribed in the iPhone app, manage it in your Apple account.",
    ],
    refund: "Not guaranteed. Requests go to billing@calendly.com after cancelling.",
    source: { label: "Calendly Help", url: "https://calendly.com/help/how-to-change-your-plan-or-billing-information" },
    lastChecked: CHECKED,
  },
  {
    slug: "lovable",
    name: "Lovable",
    kind: "service",
    category: "Developer tools",
    aliases: ["Lovable", "Lovable Labs Incorporated", "Lovable Labs"],
    summary: "Cancel Lovable by downgrading the workspace to Free. The paid plan stays active until the end of the billing period.",
    methods: [
      {
        title: "In a browser (owner or admin)",
        steps: [
          "Open Workspace settings, then Plans & credit usage.",
          "Select Manage on the plan card.",
          "Choose Downgrade to free.",
        ],
      },
    ],
    notes: [
      "The mobile app has no cancel option. Use a browser.",
      "Unused monthly and rollover credits are frozen on Free and aren't refunded.",
      "Deleting your account doesn't stop workspace billing. Cancel first.",
    ],
    refund: "The current billing period isn't refunded.",
    source: { label: "Lovable Docs", url: "https://docs.lovable.dev/introduction/manage-subscription" },
    lastChecked: CHECKED,
  },
  {
    slug: "zee5",
    name: "ZEE5",
    kind: "service",
    category: "Streaming",
    aliases: ["ZEE5", "Zee5", "Zee 5"],
    summary: "Turn off ZEE5 renewal from My Subscription. Cancellation applies at the end of the current billing cycle.",
    methods: [
      {
        title: "On the website",
        steps: [
          "Sign in, click Profile, then Control Center.",
          "Open Account Management, then My Subscription.",
          "Choose Cancel Renewal and confirm.",
        ],
      },
      {
        title: "In the Android app",
        steps: [
          "Tap Profile, then Control Center.",
          "Open Plans & Rentals, then Manage Subscription.",
          "Tap Cancel Subscription.",
        ],
      },
      {
        title: "Billed through the App Store",
        steps: ["Cancel in Settings → your name → Subscriptions → ZEE5."],
      },
    ],
    notes: [
      "Turn off renewal before deleting your account. Deleting it while a plan is active ends access without a refund.",
      "Pausing or removing UPI AutoPay may end your service early.",
      "Still stuck? Email support.in@zee5.com.",
    ],
    source: { label: "ZEE5 Help Center", url: "https://helpcenter.zee5.com/portal/en/kb/articles/how-do-i-cancel-auto-renewal-of-my-subscription" },
    lastChecked: CHECKED,
  },
  {
    slug: "swiggy-one",
    name: "Swiggy One",
    kind: "service",
    category: "Food & Delivery",
    aliases: ["Swiggy One", "Swiggy One Lite", "Swiggy"],
    summary: "Swiggy's terms say a Swiggy One or One Lite membership can't be cancelled once bought. It runs to the end of the period. You can stop it from renewing.",
    methods: [
      {
        title: "Stop it renewing",
        steps: [
          "Check the Help section in the Swiggy app for the current renewal options for your membership.",
          "If it renews through UPI AutoPay, revoke the mandate in your UPI app before the renewal date.",
        ],
      },
    ],
    notes: [
      "If you bought the membership together with an order and that order is cancelled, the membership is cancelled and refunded too.",
    ],
    refund: "No refund once the membership has started, except when Swiggy itself cancels it.",
    source: { label: "Swiggy Terms & Conditions", url: "https://www.swiggy.com/terms-and-conditions" },
    lastChecked: CHECKED,
  },
];

const allPaymentGuides: CancelGuide[] = [...paymentGuides, ...morePaymentGuides];
const allServiceGuides: CancelGuide[] = [...serviceGuides, ...moreServiceGuides, ...moreServiceGuides2];
for (const g of [...allPaymentGuides, ...allServiceGuides]) {
  const extra = extraAliases[g.slug];
  if (extra) g.aliases = [...g.aliases, ...extra];
}

export const cancelGuides: CancelGuide[] = [...allPaymentGuides, ...allServiceGuides];
export const cancelGuideSlugs = cancelGuides.map((g) => g.slug);
export const paymentCancelGuides = allPaymentGuides;
export const serviceCancelGuides = allServiceGuides;

export const getCancelGuide = (slug?: string) => cancelGuides.find((g) => g.slug === slug);

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Find a guide for an app name from the Saveiy app (exact alias match, case and punctuation ignored). */
export const findCancelGuideForApp = (appName?: string | null) => {
  if (!appName) return undefined;
  const n = norm(appName);
  return allServiceGuides.find((g) => g.aliases.some((a) => norm(a) === n))
    ?? allPaymentGuides.find((g) => g.aliases.some((a) => norm(a) === n));
};


// Editorial publication and update dates for this public cancellation library.
export const CANCEL_GUIDES_PUBLISHED = "2026-12-09";
export const CANCEL_GUIDES_UPDATED = "2026-12-19";

export function cancelGuideCheckedDate(guide: CancelGuide) {
  return new Date(`${guide.lastChecked} 00:00:00 UTC`).toISOString().slice(0, 10);
}

export function cancelGuideModifiedDate(guide: CancelGuide) {
  const checked = cancelGuideCheckedDate(guide);
  return checked > CANCEL_GUIDES_UPDATED ? checked : CANCEL_GUIDES_UPDATED;
}

const relatedCategory: Record<string, string> = {
  "Shopping & Streaming": "Streaming",
  "Storage & AI": "Cloud storage",
  "Audiobooks": "Books & Audiobooks",
};

function relatedTopic(guide: CancelGuide) {
  return guide.kind === "payment" ? "payment" : relatedCategory[guide.category] ?? guide.category;
}

export function getRelatedCancelGuides(guide: CancelGuide) {
  const peers = cancelGuides.filter((entry) => relatedTopic(entry) === relatedTopic(guide));
  const current = peers.findIndex((entry) => entry.slug === guide.slug);
  const neighbors = [-1, 1, -2, 2].map((offset) => peers[(current + offset + peers.length) % peers.length]);
  return [...new Set(neighbors)].filter((entry) => entry.slug !== guide.slug);
}

export const getBlogCancelGuide = (slug: string) => cancelGuides.find((guide) => guide.blogSlug === slug);
