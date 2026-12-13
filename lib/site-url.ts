const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://www.pinnacledesignstudio.in';
const siteOrigin = new URL(configuredSiteUrl).origin;

export const SITE_URL = new URL(`${siteOrigin}/`);

export function siteUrlFor(path: string): string {
  return new URL(path.replace(/^\/+/, ''), SITE_URL).toString();
}
