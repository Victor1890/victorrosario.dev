"use client";

import BlogLayout from "@layout/BlogLayout";
import { Post } from "@lib/types";

export default function BlogPost({
  post,
  children,
}: {
  post: Post;
  children: React.ReactNode;
}) {
  return <BlogLayout post={post}>{children}</BlogLayout>;
}
