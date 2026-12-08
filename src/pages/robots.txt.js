import { siteUrl } from "../lib/urls";

export async function getServerSideProps({ req, res }) {
  const base = siteUrl(req);
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=3600, stale-while-revalidate=86400",
  );
  res.write(`User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
  res.end();
  return { props: {} };
}
export default function Robots() {
  return null;
}
