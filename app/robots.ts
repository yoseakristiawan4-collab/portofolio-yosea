import type { MetadataRoute } from "next";
import { identitas } from "@/lib/konten";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${identitas.situs}/sitemap.xml`,
  };
}
