import type { MetadataRoute } from "next";

const asalan = "https://yoseakristiawan.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${asalan}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
