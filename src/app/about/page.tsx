import type { Metadata } from "next";
import pageMeta from "@content/meta";
import { getEntry } from "@lib/content";
import { buildMetadata } from "@lib/metadata";
import About from "@views/About";

export const metadata: Metadata = buildMetadata(pageMeta.about, "/about");

export default function Page() {
  const { body, ...about } = getEntry("page", "about");

  return (
    <About about={about}>
      {body}
    </About>
  );
}
