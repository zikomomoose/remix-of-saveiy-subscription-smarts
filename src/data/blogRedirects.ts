// Redirect map for legacy or renamed blog slugs.
// Add entries as: "old-slug": "new-slug"
// The build publishes permanent redirects, and client navigation uses the same map.
export const blogSlugRedirects: Record<string, string> = {
  "who-is-charging-my-upi-autopay-india": "find-active-upi-autopay-mandates",
  "subscription-manager-app": "subscription-manager-app-in-india",
  "upi-autopay-mandates-india-guide": "find-active-upi-autopay-mandates",
};
