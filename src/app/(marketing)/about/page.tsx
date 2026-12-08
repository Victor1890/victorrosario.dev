import type { Metadata } from "next";
import pageMeta from "@/content/meta";
import { getEntry } from "@/modules/editorial/server";
import { buildMetadata } from "@/shared/libs/metadata";
import { AboutPage } from "@/modules/profile";

export const metadata: Metadata = buildMetadata(pageMeta.about, "/about");

export default function Page() {
  const { body, ...about } = getEntry("page", "about");

  return (
    <AboutPage about={about}>
      {body}
    </AboutPage>
  );
}
