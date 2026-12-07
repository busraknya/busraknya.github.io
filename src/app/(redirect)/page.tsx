import type { Metadata } from "next";
import { Redirect } from "./Redirect";
import { basePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "Büşra Konya",
  robots: { index: false, follow: true },
  icons: { icon: `${basePath}/icon.svg` },
};

export default function RootPage() {
  return <Redirect />;
}
