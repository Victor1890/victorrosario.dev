import type { Metadata } from "next";
import pageMeta from "@content/meta";
import { listEntries } from "@lib/content";
import { buildMetadata } from "@lib/metadata";
import Projects from "@views/Projects";

export const metadata: Metadata = buildMetadata(pageMeta.projects, "/projects");

export default function Page() {
  return <Projects projects={listEntries("project")} />;
}
