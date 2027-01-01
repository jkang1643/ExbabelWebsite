import { comparisons, comparisonHref } from "@/lib/comparisons";
import { MetadataRoute } from "next";
import { getAllPosts, getAllCategories } from "@/lib/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const blogPosts = getAllPosts().map((post) => ({
    url: `https://www.exbabel.com${post.canonicalUrl.replace(/\/$/, "")}/`,
    lastModified: new Date(post.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const categoryPages = getAllCategories().map((cat) => ({
    url: `https://www.exbabel.com/blog/category/${cat.slug}/`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    { url: "https://www.exbabel.com/faq/", lastModified: new Date("2027-01-01"), changeFrequency: "monthly", priority: 0.8 },
    { url: "https://www.exbabel.com/tools/translation-cost-calculator/", lastModified: new Date("2027-01-01"), changeFrequency: "monthly", priority: 0.7 },
    { url: "https://www.exbabel.com/unlimited-languages/", changeFrequency: "monthly", priority: 0.9 },
    { url: "https://www.exbabel.com/pricing/", changeFrequency: "monthly", priority: 0.9 },
    { url: "https://www.exbabel.com/solutions/church-translation/", changeFrequency: "monthly", priority: 0.9 },
    { url: "https://www.exbabel.com/solutions/events/", changeFrequency: "monthly", priority: 0.9 },
    { url: "https://www.exbabel.com/solutions/business/", changeFrequency: "monthly", priority: 0.9 },
    { url: "https://www.exbabel.com/", lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: "https://www.exbabel.com/events/", lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: "https://www.exbabel.com/live/", lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: "https://www.exbabel.com/impact/", lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: "https://www.exbabel.com/guides/", lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: "https://www.exbabel.com/guides/listener/", lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: "https://www.exbabel.com/guides/broadcasting/", lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: "https://www.exbabel.com/demo/", lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: "https://www.exbabel.com/how-it-works/", lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: "https://www.exbabel.com/research/", lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: "https://www.exbabel.com/research/un-speech-translation/", lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: "https://www.exbabel.com/lab-test/", lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: "https://www.exbabel.com/blog/", lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: "https://www.exbabel.com/compare/", changeFrequency: "monthly" },
    ...comparisons.map(({ slug }) => ({ url: "https://www.exbabel.com" + comparisonHref(slug), changeFrequency: "monthly" as const })),
    ...categoryPages,
    ...blogPosts,
    { url: "https://www.exbabel.com/privacy/", lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: "https://www.exbabel.com/terms/", lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];
}
