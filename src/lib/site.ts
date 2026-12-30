import { fullName, studio } from "@/content/practice";

function getOrigin() {
  const value = process.env.SITE_URL?.trim();
  if (!value) return undefined;
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  ) {
    throw new Error(
      "SITE_URL needs a public HTTPS origin without a path, credentials, query or fragment.",
    );
  }
  return url.origin;
}
export const origin = getOrigin();
export const title = `${fullName} in ${studio.city}`;
export const description = `${studio.name} is a Kolkata practice offering master planning, architecture, interiors, structural engineering and electrical, mechanical and plumbing design.`;
