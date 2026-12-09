"use client";

import { MotionConfig } from "framer-motion";
import Layout from "@/shared/components/Layout";
import { DarkModeProvider } from "@/shared/context/darkModeContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <DarkModeProvider>
      <MotionConfig reducedMotion="user">
        <Layout>{children}</Layout>
      </MotionConfig>
    </DarkModeProvider>
  );
}
