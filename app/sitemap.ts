import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "locations/", "services/", "about/", "contact/"].map((path) => ({
    url: `https://ev.zedqhub.com/${path}`,
    changeFrequency: "monthly",
    priority: path ? 0.8 : 1,
  }));
}
