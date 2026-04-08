import type { MetadataRoute } from "next";

const BASE_URL = "https://embeddedlinuxgroup.com";

// Showcase project IDs — keep in sync with PROJECTS array in showcase/page.tsx
const PROJECT_IDS = [
  "neuropath-surgical",
  "omnistack-logistics",
  "vshift-thermal",
  "agri-sense-platform",
  "nexthome-hub",
  "edulearn-platform",
  "mediastream-entertainment",
  "powerwatch-energy",
];

// Blog post IDs — keep in sync with BLOG_POSTS array in blog/[id]/page.tsx
const BLOG_IDS = [
  "yocto-real-time-kernel",
  "embedded-ai-edge",
  "rtos-vs-linux",
  "can-bus-automotive",
  "iot-lpwan-agriculture",
  "matter-thread-smarthome",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/showcase`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/products`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/academy`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = PROJECT_IDS.map((id) => ({
    url: `${BASE_URL}/showcase/${id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_IDS.map((id) => ({
    url: `${BASE_URL}/blog/${id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
