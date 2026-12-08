import StaticPage from "@components/StaticPage";
import pageMeta from "@content/meta";
import { getPost } from "@lib/content";
import { Post } from "@lib/types";

export default function Privacy({ page }: { page: Post }) {
  return <StaticPage metadata={pageMeta.privacy} page={page} />;
}

export async function getStaticProps() {
  return { props: { page: await getPost("pages", "privacy") } };
}
