"use client";

import Layout from "@/shared/components/Layout";
import { DarkModeProvider } from "@/shared/context/darkModeContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <DarkModeProvider>
      <Layout>{children}</Layout>
    </DarkModeProvider>
  );
}
