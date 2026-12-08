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

      <TopNavbar />
      <main>{children}</main>
      <Footer setShowQR={setShowQR} showQR={showQR} />
      <ScrollToTopButton />
      <QRCodeContainer showQR={showQR} setShowQR={setShowQR} />
    </>
  );
}
