import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import pageMeta from "@/content/meta";
import siteConfig from "@/content/siteConfig";
import Layout from "@/shared/components/Layout";
import Providers from "./providers";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: pageMeta.home.title,
    template: `%s - ${siteConfig.person.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.person.name, url: siteConfig.url }],
};

export const viewport: Viewport = { themeColor: "#000000" };

const inter = localFont({
  src: "../shared/fonts/Inter-var.woff2",
  weight: "100 900",
  variable: "--font-inter-face",
});

// Only article bodies use Barlow, so it loads when a page needs it.
const barlow = localFont({
  src: [
    { path: "../shared/fonts/Barlow-400.woff2", weight: "400" },
    { path: "../shared/fonts/Barlow-500.woff2", weight: "500" },
    { path: "../shared/fonts/Barlow-600.woff2", weight: "600" },
    { path: "../shared/fonts/Barlow-700.woff2", weight: "700" },
    { path: "../shared/fonts/Barlow-800.woff2", weight: "800" },
  ],
  variable: "--font-barlow-face",
  preload: false,
});

// Sets the theme before the first paint, so dark mode does not flash.
const themeScript = `try{if(localStorage.getItem("isDarkMode")==="true")document.body.classList.add("dark");}catch{}`;

// Entrance animations are server-rendered hidden. Without JavaScript, show everything.
const noScriptStyle = `[style="opacity:0"],[style^="opacity:0;"]{opacity:1!important;transform:none!important}path[stroke-dasharray]{stroke-dasharray:none!important}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${barlow.variable}`}>
      {/* The theme class is added to <body> in the browser. */}
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{noScriptStyle}</style>
        </noscript>
        <Providers>
          <Layout>{children}</Layout>
        </Providers>
      </body>
    </html>
  );
}
