import "@/app/globals.css";
import { basePath } from "@/lib/site";

// Sends visitors from "/" to the English home page before anything is painted.
// The script runs in <head>, so the language links below are never seen when JavaScript works.
const target = `${basePath}/en/`;
const redirectScript = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){}location.replace(${JSON.stringify(target)})})()`;

export default function RedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
        <noscript>
          <meta httpEquiv="refresh" content={`0; url=${target}`} />
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
