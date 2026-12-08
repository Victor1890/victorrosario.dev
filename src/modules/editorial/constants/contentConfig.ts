import type { Kind } from "../libs/core";

/* Where each kind of entry is written, and where it is served. */
export const contentConfig: Record<Kind, { folder: string; path: string }> = {
  blog: { folder: "blogs", path: "/blogs/" },
  project: { folder: "projects", path: "/projects/" },
  page: { folder: "pages", path: "/" },
};
