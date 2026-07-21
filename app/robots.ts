import type { MetadataRoute } from "next";

// Deliberately unindexed: this page is a targeted job application shared by
// direct link. See the robots meta in layout.tsx for the belt-and-suspenders.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
