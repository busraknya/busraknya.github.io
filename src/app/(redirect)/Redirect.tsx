"use client";

import Link from "next/link";
import { useEffect } from "react";
import { basePath } from "@/lib/site";

export function Redirect() {
  useEffect(() => {
    // The site always opens in English. Turkish is one click away in the navigation.
    window.location.replace(`${basePath}/en/`);
  }, []);

  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <p className="mb-4 text-muted">Büşra Konya</p>
      <ul className="space-y-2 text-xl">
        <li><Link href="/en/" className="underline underline-offset-4">English</Link></li>
        <li><Link href="/tr/" className="underline underline-offset-4">Türkçe</Link></li>
      </ul>
    </main>
  );
}
