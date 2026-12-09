"use client";

import PageHeader from "@/shared/components/PageHeader";
import type { Heading } from "../libs/core";
import TableOfContents from "./TableOfContents";

/* A body of prose under the site's page header. */
export default function HeaderArticle({
  watermark,
  eyebrow,
  title,
  description,
  className,
  proseWidth,
  headings,
  toolbar,
  children,
}: {
  watermark: string;
  eyebrow: string;
  title: string;
  description: string;
  className: string;
  proseWidth: "max-w-3xl" | "max-w-max";
  /* Given to show a table of contents. */
  headings?: Heading[];
  toolbar?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      {headings && <TableOfContents headings={headings} />}

      <PageHeader
        watermark={watermark}
        eyebrow={eyebrow}
        title={title}
        description={description}
        className={className}
      >
        {toolbar}
        <div className={`${proseWidth} font-barlow prose-typography`}>
          {children}
        </div>
      </PageHeader>
    </>
  );
}
