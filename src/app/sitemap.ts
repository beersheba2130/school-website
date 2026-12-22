import type { MetadataRoute } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://beershebaschoolhaldwani.com";

const ROUTES = [
  "",
  "/about",
  "/academics",
  "/facility",
  "/inclusive-learning",
  "/toppers",
  "/image-gallery",
  "/video-gallery",
  "/news-event",
  "/message",
  "/disclosure",
  "/fee-list",
  "/book-list",
  "/transfer-certificate",
  "/registeration",
  "/contact-us",
  "/blog",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" || route === "/news-event" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/registeration" ? 0.9 : 0.7,
  }));
}
