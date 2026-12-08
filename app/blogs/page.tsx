import pageMeta from "@content/meta";
import { getAllMeta } from "@lib/content";
import metadata from "@lib/metadata";
import Blogs from "@views/Blogs";

export const generateMetadata = () => metadata(pageMeta.blogs, "/blogs");

export default function Page() {
  return <Blogs blogs={getAllMeta("blogs")} />;
}
