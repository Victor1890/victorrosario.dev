"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { HiOutlineQrcode } from "react-icons/hi";
import useWindowLocation from "@/shared/hooks/useWindowLocation";
import { MdClose } from "react-icons/md";
import { motion } from "framer-motion";
import Modal from "@/shared/components/Modal";
import { useDarkMode } from "@/shared/context/darkModeContext";

// Loaded when the dialog first opens.
const QRCode = dynamic(() => import("react-qr-code"));

export default function QRCodeContainer() {
  const [showQR, setShowQR] = useState(false);
  const { currentURL } = useWindowLocation();
  const { isDarkMode } = useDarkMode();

  function downloadQRCode() {
    const svg = document.getElementById("QRCode");
    const svgData = new XMLSerializer().serializeToString(svg!);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = "QRCode";
      downloadLink.href = `${pngFile}`;
      downloadLink.click();
    };
    img.src = `data:image/svg+xml;base64,${btoa(svgData)}`;
  }

  return (
    <>
      {/* QR button — matches contact CTA invert style */}
      <motion.button
        whileTap={{ scale: 0.96 }}
        onClick={() => setShowQR(true)}
        aria-haspopup="dialog"
        aria-expanded={showQR}
        className="group relative inline-flex items-center gap-2 px-4 py-2 pointer-coarse:min-h-11 border border-gray-900 dark:border-white text-gray-900 dark:text-white text-sm font-semibold overflow-hidden hover:text-white dark:hover:text-gray-900 transition-colors duration-300"
        aria-label="Show QR Code"
      >
        <span className="absolute inset-0 bg-gray-900 dark:bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
        <span className="relative z-10 flex items-center gap-2">
          <HiOutlineQrcode className="w-4 h-4" />
          QR Code
        </span>
      </motion.button>

      <Modal
        aria-label="QR code"
        open={showQR}
        onClose={() => setShowQR(false)}
        className="m-auto w-full max-w-xs bg-transparent p-0 backdrop:bg-black/50"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 340, damping: 30 }}
        >
          <div className="bg-white dark:bg-darkPrimary border border-gray-200 dark:border-darkBorder">
            {/* Header */}
            <div className="h-0.5 w-full bg-gray-900 dark:bg-white" />
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-darkBorder">
              <div>
                <span className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-600 dark:text-gray-400 block leading-none mb-1">
                  Share
                </span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  Scan QR Code
                </span>
              </div>
              <button
                onClick={() => setShowQR(false)}
                aria-label="Close"
                className="w-8 h-8 pointer-coarse:size-11 flex items-center justify-center border border-gray-200 dark:border-darkBorder text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-900 dark:hover:border-white transition-colors"
              >
                <MdClose className="w-4 h-4" />
              </button>
            </div>

            {/* QR code */}
            <div className="p-6 flex justify-center border-b border-gray-200 dark:border-darkBorder">
              <QRCode
                id="QRCode"
                value={currentURL}
                size={180}
                // Literal, not var(): the PNG download cannot resolve CSS variables.
                bgColor={isDarkMode ? "#181a1b" : "#ffffff"}
                fgColor={isDarkMode ? "#ffffff" : "#111827"}
              />
            </div>

            {/* URL + download */}
            <div className="px-5 py-4 space-y-3">
              <p className="font-mono text-[10px] tracking-[0.2em] text-gray-600 dark:text-gray-400 truncate">
                {currentURL}
              </p>
              <button
                onClick={downloadQRCode}
                className="w-full py-2.5 pointer-coarse:min-h-11 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-mono text-[10px] tracking-[0.35em] uppercase hover:opacity-80 transition-opacity"
              >
                Download PNG
              </button>
            </div>
          </div>
        </motion.div>
      </Modal>
    </>
  );
}
