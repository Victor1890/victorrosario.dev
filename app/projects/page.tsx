import pageMeta from "@content/meta";
import { getAllMeta } from "@lib/content";
import metadata from "@lib/metadata";
import Projects from "@views/Projects";

export const generateMetadata = () => metadata(pageMeta.projects, "/projects");

export default function Page() {
  return <Projects projects={getAllMeta("projects")} />;
}
