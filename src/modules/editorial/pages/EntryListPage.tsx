"use client";

import PageHeader from "@/shared/components/PageHeader";
import PostSearchList from "../components/PostSearchList";
import ProjectGrid from "../components/ProjectGrid";
import { listPages } from "../constants/listPages";
import type { Post, Project } from "../libs/core";

type Props =
  | { kind: "blog"; entries: Post[] }
  | { kind: "project"; entries: Project[] };

export default function EntryListPage(props: Props) {
  const { watermark, eyebrow, title, description } = listPages[props.kind];

  return (
    <PageHeader
      watermark={watermark}
      eyebrow={eyebrow}
      title={title}
      description={description(props.entries.length)}
      className="pb-24"
    >
      {props.kind === "blog" ? (
        <PostSearchList posts={props.entries} />
      ) : (
        <ProjectGrid projects={props.entries} />
      )}
    </PageHeader>
  );
}
