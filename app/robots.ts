import { DomainUrl } from "@/constants/DomainUrl";
import BASE_API_URL from "@/services/axiosInstance";
import { MetadataRoute } from "next";

export default async function robots(): Promise<MetadataRoute.Robots> {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/privacy"],
      },
    ],
    sitemap: `${DomainUrl}/sitemap.xml`,
  };
}
