import { MDXRemote } from "next-mdx-remote";
import MDXComponents from "@components/MDXComponents";
import MetaData from "@components/MetaData";
import PageHeader from "@components/PageHeader";
import { PageData, Post } from "@lib/types";

export default function StaticPage({
  metadata,
  page,
}: {
  metadata: PageData;
  page: Post;
}) {
  return (
    <>
      <MetaData
        title={metadata.title}
        description={metadata.description}
        previewImage={metadata.image}
        keywords={metadata.keywords}
      />

      <PageHeader
        watermark={page.title.toLowerCase()}
        eyebrow={page.title}
        title={page.title}
        description={page.excerpt}
        className="pb-16"
      >
        <div className="max-w-max font-barlow prose-typography">
          <MDXRemote {...page.source} components={MDXComponents} />
        </div>
      </PageHeader>
    </>
  );
}
