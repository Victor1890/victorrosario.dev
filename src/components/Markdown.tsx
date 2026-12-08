import { MDXRemote } from "next-mdx-remote/rsc";
import MDXComponents from "@components/MDXComponents";
import { mdxOptions } from "@lib/content";

export default function Markdown({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={MDXComponents}
      options={{ mdxOptions }}
    />
  );
}
