import Markdown from "@components/Markdown";
import pageMeta from "@content/meta";
import { getPost } from "@lib/content";
import metadata from "@lib/metadata";
import About from "@views/About";

export const generateMetadata = () => metadata(pageMeta.about, "/about");

export default function Page() {
  const { content, ...about } = getPost("pages", "about");

  return (
    <About about={about}>
      <Markdown source={content} />
    </About>
  );
}
