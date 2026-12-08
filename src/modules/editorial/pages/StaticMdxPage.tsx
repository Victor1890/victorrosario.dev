"use client";

import PageHeader from "@/shared/components/PageHeader";
import type { Page } from "../libs/core";

export default function StaticPage({
  page,
  children,
}: {
  page: Page;
  children: React.ReactNode;
}) {
  return (
    <PageHeader
      watermark={page.title.toLowerCase()}
      eyebrow={page.title}
      title={page.title}
      description={page.excerpt}
      className="pb-16"
    >
      <div className="max-w-max font-barlow prose-typography">{children}</div>
    </PageHeader>
  );
}
