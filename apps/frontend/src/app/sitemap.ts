import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/api/articles";
import { getPrograms } from "@/lib/api/programs";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, programs] = await Promise.all([getArticles(), getPrograms()]);

  const staticRoutes = ["", "/about", "/services", "/partners", "/news", "/contact"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const articleRoutes = articles.map((article) => ({
    url: `${siteUrl}/news/${article.slug}`,
    lastModified: article.publishedAt ? new Date(article.publishedAt) : new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const programRoutes = programs.map((program) => ({
    url: `${siteUrl}/programs/${program.slug}`,
    lastModified: program.publishedAt ? new Date(program.publishedAt) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...articleRoutes, ...programRoutes];
}
