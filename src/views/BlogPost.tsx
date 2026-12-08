"use client";

import BlogLayout from "@layout/BlogLayout";
import type { Entry } from "@lib/content";

export default function BlogPost({
  post,
  children,
}: {
  post: Omit<Entry<"blog">, "body">;
  children: React.ReactNode;
}) {
  return <BlogLayout post={post}>{children}</BlogLayout>;
}
