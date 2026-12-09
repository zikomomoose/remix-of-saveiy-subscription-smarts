import { describe, expect, it } from "vitest";
import { cancelGuides, cancelGuideSlugs, paymentCancelGuides, serviceCancelGuides, findCancelGuideForApp } from "./cancelGuides";
import { extraAliases } from "./cancelGuidesMore";

describe("expanded cancel guide registry", () => {
  it("contains 124 unique guides", () => {
    expect(cancelGuides).toHaveLength(124);
    expect(new Set(cancelGuideSlugs).size).toBe(124);
  });

  it("contains 9 payment/category guides", () => {
    expect(paymentCancelGuides).toHaveLength(9);
    expect(paymentCancelGuides.every((guide) => guide.kind === "payment")).toBe(true);
  });

  it("contains 115 service guides", () => {
    expect(serviceCancelGuides).toHaveLength(115);
    expect(serviceCancelGuides.every((guide) => guide.kind === "service")).toBe(true);
  });

  it.each(["utility-bills", "meta-verified", "youtube-channel-membership"])("includes the requested %s page", (slug) => {
    expect(cancelGuideSlugs).toContain(slug);
  });

  it("matches app names from both extension files", () => {
    expect(findCancelGuideForApp("Electricity bill")?.slug).toBe("utility-bills");
    expect(findCancelGuideForApp("Meta Verified")?.slug).toBe("meta-verified");
    expect(findCancelGuideForApp("YouTube Channel Membership")?.slug).toBe("youtube-channel-membership");
    expect(findCancelGuideForApp("Netflix")?.slug).toBe("netflix");
  });

  it("merges every supplied extra alias into its guide", () => {
    expect(Object.keys(extraAliases).length).toBeGreaterThan(0);
    for (const [slug, aliases] of Object.entries(extraAliases)) {
      const guide = cancelGuides.find((entry) => entry.slug === slug);
      expect(guide, slug).toBeDefined();
      for (const alias of aliases) expect(guide?.aliases, slug).toContain(alias);
    }
  });
});