import type { Metadata } from "next";
import pageMeta from "@/content/meta";
import { buildMetadata } from "@/shared/libs/metadata";
import { UtilitiesPage } from "@/modules/utilities";

export const metadata: Metadata = buildMetadata(pageMeta.utilities, "/utilities");

export default function Page() {
  return <UtilitiesPage />;
}
