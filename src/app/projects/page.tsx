import type { Metadata } from "next";
import pageMeta from "@/content/meta";
import { listEntries } from "@/modules/editorial/server";
import { buildMetadata } from "@/shared/libs/metadata";
import { ProjectListPage } from "@/modules/editorial";

export const metadata: Metadata = buildMetadata(pageMeta.projects, "/projects");

export default function Page() {
  return <ProjectListPage projects={listEntries("project")} />;
}
