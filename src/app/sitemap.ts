import type { MetadataRoute } from "next";
import { projects } from "@/features/landing/data/projects";

const BASE_URL = "https://jesus-paz-portafolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects
      .filter((project) => project.hasDetailPage !== false)
      .map((project) => ({
        url: `${BASE_URL}/proyectos/${project.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
  ];
}
