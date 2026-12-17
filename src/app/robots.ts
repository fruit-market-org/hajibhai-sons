import type { MetadataRoute } from "next";
import { COMPANY } from "@/constants/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${COMPANY.siteUrl}/sitemap.xml` };
}
