export function siteUrl(request) {
  const configured = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(
    /\/+$/,
    "",
  );
  if (configured) return configured;
  if (!request) return undefined;

  const protocol = request.headers["x-forwarded-proto"] || "https";
  return `${protocol}://${request.headers.host}`;
}

export function absoluteUrl(path = "/") {
  const base = siteUrl();
  return base ? `${base}${path}` : undefined;
}
