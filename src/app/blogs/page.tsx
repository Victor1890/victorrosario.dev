import type { Metadata } from "next";
import pageMeta from "@content/meta";
import { listEntries } from "@lib/content";
import { buildMetadata } from "@lib/metadata";
import Blogs from "@views/Blogs";

export const metadata: Metadata = buildMetadata(pageMeta.blogs, "/blogs");

export default function Page() {
  return <Blogs blogs={listEntries("blog")} />;
}
