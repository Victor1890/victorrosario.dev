import type { Metadata } from "next";
import pageMeta from "@content/meta";
import { buildMetadata } from "@lib/metadata";
import Utilities from "@views/Utilities";

export const metadata: Metadata = buildMetadata(pageMeta.utilities, "/utilities");

export default function Page() {
  return <Utilities />;
}
