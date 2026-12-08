"use client";

import Layout from "@layout/Layout";
import { DarkModeProvider } from "@context/darkModeContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <DarkModeProvider>
      <Layout>{children}</Layout>
    </DarkModeProvider>
  );
}
