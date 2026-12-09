import HeaderArticle from "../components/HeaderArticle";
import PostArticle from "../components/PostArticle";
import ProjectLinks from "../components/ProjectLinks";
import type { Kind } from "../libs/core";
import { content, getEntry } from "../libs/entries";
import { createEntryResolution } from "../libs/entryResolution";
import { structuredData } from "../libs/structuredData";
import siteConfig from "@/content/siteConfig";
import JsonLd from "@/shared/components/JsonLd";

const resolution = createEntryResolution(content);

function EntryJsonLd({
  kind,
  slug,
}: {
  kind: "blog" | "project";
  slug: string;
}) {
  const { data, path } = resolution.pageData(kind, slug);
  const site = { url: siteConfig.url, author: siteConfig.person.name };

  return structuredData(
    kind,
    { ...data, href: path, date: data.published },
    site,
  ).map((item) => <JsonLd key={String(item["@type"])} data={item} />);
}

/* One entry, laid out for its kind. Server only. */
export default function EntryDetailPage({
  kind,
  slug,
}: {
  kind: Kind;
  slug: string;
}) {
  if (kind === "blog") {
    const { body, ...post } = getEntry(kind, slug);
    return (
      <>
        <EntryJsonLd kind={kind} slug={slug} />
        <PostArticle post={post}>{body}</PostArticle>
      </>
    );
  }

  if (kind === "project") {
    const { body, headings, ...project } = getEntry(kind, slug);
    return (
      <>
        <EntryJsonLd kind={kind} slug={slug} />
        <HeaderArticle
          watermark="work"
          eyebrow="Project"
          title={project.title}
          description={project.excerpt}
          className="pb-24"
          proseWidth="max-w-3xl"
          headings={headings}
          toolbar={<ProjectLinks project={project} />}
        >
          {body}
        </HeaderArticle>
      </>
    );
  }

  const page = getEntry(kind, slug);
  return (
    <HeaderArticle
      watermark={page.title.toLowerCase()}
      eyebrow={page.title}
      title={page.title}
      description={page.excerpt}
      className="pb-16"
      proseWidth="max-w-max"
    >
      {page.body}
    </HeaderArticle>
  );
}
