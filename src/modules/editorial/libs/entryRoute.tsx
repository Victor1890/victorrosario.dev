import type { Metadata } from "next";
import siteConfig from "@/content/siteConfig";
import { buildMetadata } from "@/shared/libs/metadata";
import EntryDetailPage from "../pages/EntryDetailPage";
import { content } from "./entries";
import { createEntryResolution } from "./entryResolution";

type Props = { params: Promise<{ slug: string }> };

const resolution = createEntryResolution(content, siteConfig.person.name);

/* Everything a `[slug]` route needs for one kind of entry. */
export function entryRoute(kind: "blog" | "project") {
  return {
    generateStaticParams: () => resolution.staticParams(kind),

    async generateMetadata({ params }: Props): Promise<Metadata> {
      const { data, path } = resolution.pageData(kind, (await params).slug);
      return buildMetadata(data, path);
    },

    async Page({ params }: Props) {
      return <EntryDetailPage kind={kind} slug={(await params).slug} />;
    },
  };
}
