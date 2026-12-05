import { workSlugs } from "@/lib/portfolio-work";
export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return [
    "/",
    "/showcase",
    "/projects",
    "/interests",
    "/archive",
    "/about",
    "/sources",
    ...workSlugs.map(slug => `/work/${slug}`),
  ].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
