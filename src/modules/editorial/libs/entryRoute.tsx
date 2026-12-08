import type { Metadata } from "next";
import siteConfig from "@/content/siteConfig";
import { buildMetadata } from "@/shared/libs/metadata";
import EntryDetailPage from "../pages/EntryDetailPage";
import { getEntry, listEntries } from "./entries";

type Props = { params: Promise<{ slug: string }> };

/* Everything a `[slug]` route needs for one kind of entry. */
export function entryRoute(kind: "blog" | "project") {
  return {
    generateStaticParams: () =>
      listEntries(kind).map(({ slug }) => ({ slug })),

    async generateMetadata({ params }: Props): Promise<Metadata> {
      const entry = getEntry(kind, (await params).slug);

      return buildMetadata(
        {
          title: `${entry.title} - ${siteConfig.person.name}`,
          description: entry.excerpt,
          image: entry.image,
          keywords: entry.keywords,
        },
        entry.href,
      );
    },

    async Page({ params }: Props) {
      return <EntryDetailPage kind={kind} slug={(await params).slug} />;
    },
  };
}
