import { SERVICES } from "../data/site";

const staticPages = [
  ["/", "1.0", "weekly"],
  ["/klangmeditation", "0.9", "monthly"],
  ["/angebote", "0.9", "monthly"],
  ["/preise", "0.9", "monthly"],
  ["/fuer-wen", "0.8", "monthly"],
  ["/ablauf", "0.8", "monthly"],
  ["/ueber-mich", "0.8", "monthly"],
  ["/erfahrungen", "0.7", "monthly"],
  ["/faq", "0.8", "monthly"],
  ["/kontakt", "0.8", "monthly"],
  ["/impressum", "0.3", "yearly"],
  ["/datenschutz", "0.3", "yearly"],
];

export async function getServerSideProps({ req, res }) {
  const configured = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
  const proto = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers.host;
  const base = configured || `${proto}://${host}`;
  const servicePages = SERVICES.map((service) => [`/klangmeditation/${service.slug}`, "0.85", "monthly"]);
  const pages = [...staticPages, ...servicePages];
  const urls = pages
    .map(([path, priority, changefreq]) => `<url><loc>${base}${path}</loc><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`)
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.write(xml);
  res.end();
  return { props: {} };
}

export default function Sitemap() { return null; }
