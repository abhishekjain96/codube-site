import { MetadataRoute } from "next";
import { getIndexableSeoSlugs } from "@/data/seoData";
import { FREE_TOOLS } from "@/data/toolsData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://codube.com";
  const lastModDate = new Date("2026-12-04");

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: lastModDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: lastModDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: lastModDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/directory`,
      lastModified: lastModDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: lastModDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/web-development`,
      lastModified: lastModDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/business-automation`,
      lastModified: lastModDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/custom-software`,
      lastModified: lastModDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/saas-development`,
      lastModified: lastModDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/ai-development`,
      lastModified: lastModDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: lastModDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/work/scantaker`,
      lastModified: lastModDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/work/medlearnings`,
      lastModified: lastModDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: lastModDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/why-us`,
      lastModified: lastModDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/process`,
      lastModified: lastModDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: lastModDate,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: lastModDate,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const toolRoutes: MetadataRoute.Sitemap = FREE_TOOLS.map((tool) => ({
    url: `${baseUrl}/tools/${tool.id}`,
    lastModified: lastModDate,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const TOP_PERFORMING_SLUGS = new Set([
    "custom-software-development-company-in-toronto",
    "ai-workflow-automation-services-in-austin",
    "custom-software-development-company-in-new-york",
    "website-development-company-in-kolkata",
    "mobile-app-development-company-in-san-francisco",
    "custom-software-development-company-in-melbourne",
    "custom-software-development-company-in-gurgaon",
  ]);

  const indexableSlugs = getIndexableSeoSlugs();
  const programmaticSeoRoutes: MetadataRoute.Sitemap = indexableSlugs.map((slug) => {
    let priority = 0.8;
    if (TOP_PERFORMING_SLUGS.has(slug)) {
      priority = 0.95;
    } else if (
      slug.includes("toronto") ||
      slug.includes("austin") ||
      slug.includes("new-york") ||
      slug.includes("kolkata") ||
      slug.includes("san-francisco") ||
      slug.includes("melbourne") ||
      slug.includes("gurgaon") ||
      slug.includes("jaipur") ||
      slug.includes("dubai") ||
      slug.includes("bangalore") ||
      slug.includes("london") ||
      slug.includes("singapore")
    ) {
      priority = 0.88;
    }

    return {
      url: `${baseUrl}/services/${slug}`,
      lastModified: lastModDate,
      changeFrequency: TOP_PERFORMING_SLUGS.has(slug) ? "daily" : "weekly",
      priority,
    };
  });

  return [...coreRoutes, ...toolRoutes, ...programmaticSeoRoutes];
}
