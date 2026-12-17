import type { MetadataRoute } from "next";
import { COMPANY, NAV_LINKS } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return NAV_LINKS.map((l) => ({ url: `${COMPANY.siteUrl}${l.href === "/" ? "" : l.href}`, lastModified: new Date() }));
}
