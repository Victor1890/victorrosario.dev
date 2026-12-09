import React, { useState } from "react";

import Footer from "@/shared/components/Footer";
import QRCodeContainer from "@/shared/components/QRCodeContainer";
import ScrollToTopButton from "@/shared/components/ScrollToTopButton";
import TopNavbar from "@/shared/components/TopNavbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [showQR, setShowQR] = useState(false);

  return (
    <>
      {/*{(new Date().getMonth() >= 11 || new Date().getMonth() <= 1) &&
        isDarkMode && <SnowfallCanvas />}*/}

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:bg-gray-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-white dark:focus:text-gray-900"
      >
        Skip to content
      </a>
      <TopNavbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {children}
      </main>
      <Footer setShowQR={setShowQR} showQR={showQR} />
      <ScrollToTopButton />
      <QRCodeContainer showQR={showQR} setShowQR={setShowQR} />
    </>
  );
}
