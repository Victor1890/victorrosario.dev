import { getEntry } from "../libs/entries";
import PostDetailPage from "./PostDetailPage";
import ProjectDetailPage from "./ProjectDetailPage";

export default function EntryDetailPage({
  kind,
  slug,
}: {
  kind: "blog" | "project";
  slug: string;
}) {
  if (kind === "blog") {
    const { body, ...post } = getEntry("blog", slug);
    return <PostDetailPage post={post}>{body}</PostDetailPage>;
  }

  const { body, ...project } = getEntry("project", slug);
  return <ProjectDetailPage project={project}>{body}</ProjectDetailPage>;
}
