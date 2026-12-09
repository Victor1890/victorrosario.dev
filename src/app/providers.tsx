"use client";

import { MotionConfig } from "framer-motion";
import { DarkModeProvider } from "@/shared/context/darkModeContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <DarkModeProvider>
      <MotionConfig reducedMotion="user">
        {children}
      </MotionConfig>
    </DarkModeProvider>
  );
}
