import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/500.css";
import "@fontsource/spline-sans-mono/300.css";
import "@fontsource/spline-sans-mono/400.css";
import "@/app/globals.css";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeSync } from "@/components/layout/ThemeSync";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { basePath, siteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const metadata: Metadata = { metadataBase: new URL(siteUrl), icons: { icon: `${basePath}/icon.svg` } };

// Runs before paint so the saved or system theme never flashes the wrong colors.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t="dark"}document.documentElement.dataset.theme=t}catch(e){}})()`;

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeSync />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          {t.a11y.skipToContent}
        </a>
        <Navbar
          lang={lang}
          items={[
            { slug: "about", label: t.nav.about },
            { slug: "projects", label: t.nav.projects },
            { slug: "writing", label: t.nav.notes },
            { slug: "contact", label: t.nav.contact },
          ]}
          labels={{
            main: t.nav.main,
            open: t.nav.openMenu,
            close: t.nav.closeMenu,
            home: t.a11y.homeLink,
            theme: t.a11y.toggleTheme,
          }}
        />
        <main id="main">{children}</main>
        <Footer t={t} />
        <BackToTop label={t.a11y.backToTop} />
      </body>
    </html>
  );
}
