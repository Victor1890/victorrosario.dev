import type { Metadata } from "next";
import pageMeta from "@/content/meta";
import { listEntries } from "@/modules/editorial/server";
import { buildMetadata } from "@/shared/libs/metadata";
import { PostListPage } from "@/modules/editorial";

export const metadata: Metadata = buildMetadata(pageMeta.blogs, "/blogs");

export default function Page() {
  return <PostListPage blogs={listEntries("blog")} />;
}
