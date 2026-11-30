import type { MetadataRoute } from "next";
import { identitas } from "@/lib/konten";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${identitas.situs}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
