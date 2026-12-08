import { GetStaticPropsContext } from "next";
import { MDXRemote } from "next-mdx-remote";
import BlogLayout from "@layout/BlogLayout";
import MDXComponents from "@components/MDXComponents";
import Metadata from "@components/MetaData";
import siteConfig from "@content/siteConfig";
import { getPost, getSlugs } from "@lib/content";
import { Post } from "@lib/types";

export default function BlogPage({ post }: { post: Post }) {
  return (
    <>
      <Metadata
        title={post.title}
        suffix={siteConfig.person.name}
        description={post.excerpt}
        previewImage={`${siteConfig.url}${encodeURI(post.image)}`}
        keywords={post.keywords}
      />

      <BlogLayout post={post}>
        <MDXRemote {...post.source} components={MDXComponents} />
      </BlogLayout>
    </>
  );
}

export async function getStaticProps({ params }: GetStaticPropsContext) {
  return { props: { post: await getPost("blogs", params!.slug as string) } };
}

export async function getStaticPaths() {
  const paths = getSlugs("blogs").map((slug) => ({ params: { slug } }));
  return { paths, fallback: false };
}
