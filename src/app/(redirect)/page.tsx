import type { Metadata } from "next";
import { basePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "Büşra Konya",
  robots: { index: false, follow: true },
  icons: { icon: `${basePath}/icon.svg` },
};

// Only shown if the redirect in the layout cannot run.
export default function RootPage() {
  return (
    <noscript>
      <main style={{ maxWidth: "36rem", margin: "0 auto", padding: "6rem 1.5rem" }}>
        <p><a href={`${basePath}/en/`}>English</a> · <a href={`${basePath}/tr/`}>Türkçe</a></p>
      </main>
    </noscript>
  );
}
