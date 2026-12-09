import HeaderArticle from "../components/HeaderArticle";
import PostArticle from "../components/PostArticle";
import ProjectLinks from "../components/ProjectLinks";
import type { Kind } from "../libs/core";
import { getEntry } from "../libs/entries";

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
    return <PostArticle post={post}>{body}</PostArticle>;
  }

  if (kind === "project") {
    const { body, headings, ...project } = getEntry(kind, slug);
    return (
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
