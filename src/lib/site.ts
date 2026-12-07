// Change NEXT_PUBLIC_SITE_URL when you move to a custom domain (e.g. https://yourdomain.dev).
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://busraknya.github.io"
).replace(/\/$/, "");

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const profile = {
  name: "Büşra Konya",
  github: "https://github.com/busraknya",
  linkedin: "https://linkedin.com/in/busraknya",
};
