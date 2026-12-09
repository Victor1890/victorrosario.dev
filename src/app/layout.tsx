import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import siteConfig from "@/content/siteConfig";
import Layout from "@/shared/components/Layout";
import Providers from "./providers";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  description: siteConfig.description,
  authors: [{ name: siteConfig.person.name, url: siteConfig.url }],
};

export const viewport: Viewport = { themeColor: "#000000" };

const fonts = [
  "/fonts/Barlow/Barlow-400.woff2",
  "/fonts/Barlow/Barlow-500.woff2",
  "/fonts/Barlow/Barlow-600.woff2",
  "/fonts/Barlow/Barlow-700.woff2",
  "/fonts/Barlow/Barlow-800.woff2",
  "/fonts/Inter-var.woff2",
  "/fonts/Sarina/Sarina-400.woff2",
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  fonts.forEach((font) =>
    preload(font, { as: "font", type: "font/woff2", crossOrigin: "anonymous" }),
  );

  return (
    <html lang="en">
      {/* The theme class is added to <body> in the browser. */}
      <body suppressHydrationWarning>
        <Providers>
          <Layout>{children}</Layout>
        </Providers>
      </body>
    </html>
  );
}
