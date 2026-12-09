import GithubSlugger from "github-slugger";
import { fromMarkdown } from "mdast-util-from-markdown";
import readTime from "reading-time";
import { contentConfig } from "../constants/contentConfig.ts";

export type Kind = "blog" | "project" | "page";

type Base = { slug: string; href: string; title: string; excerpt: string };
type Dated = Base & {
  date: string;
  image: string;
  keywords: string;
  /* A shorter text for search results, when the excerpt is too long. */
  description?: string;
};

export type Post = Dated & {
  readingTime: { text: string; words: number; minutes: number };
};
export type Project = Dated & {
  tools: string[];
  githubURL?: string;
  previewURL?: string;
};
export type Page = Base;

type ByKind = { blog: Post; project: Project; page: Page };
export type Summary<K extends Kind> = ByKind[K];

export type Heading = {
  depth: 2 | 3 | 4 | 5 | 6;
  anchor: string;
  text: string;
};

export type RawDocument = {
  slug: string;
  /* Where the document came from, to name it in errors. */
  file: string;
  frontmatter: Record<string, unknown>;
  markdown: string;
};
export type ContentSource = (kind: Kind) => RawDocument[];

const isString = (value: unknown) => typeof value === "string";
const optional = (check: (value: unknown) => boolean) => (value: unknown) =>
  value === undefined || check(value);

/* A round trip rejects dates that do not exist, such as 2023-02-29. */
const isDate = (value: unknown) => {
  if (typeof value !== "string") return false;
  const time = Date.parse(`${value}T00:00:00Z`);
  return !isNaN(time) && new Date(time).toISOString().slice(0, 10) === value;
};

function expect(
  { file, frontmatter }: RawDocument,
  field: string,
  check: (value: unknown) => boolean,
  expected: string,
) {
  if (!check(frontmatter[field]))
    throw new Error(`${file}: "${field}" must be ${expected}`);
}

function validate(kind: Kind, doc: RawDocument) {
  const check = (
    field: string,
    valid: (value: unknown) => boolean,
    expected: string,
  ) => expect(doc, field, valid, expected);

  check("title", isString, "a string");
  check("excerpt", isString, "a string");
  if (kind === "page") return;

  check(
    "date",
    isDate,
    "a quoted YYYY-MM-DD string",
  );
  check("image", optional(isString), "a string");
  check("keywords", optional(isString), "a string");
  check("description", optional(isString), "a string");
  if (kind === "blog") return;

  check(
    "tools",
    optional((value) => Array.isArray(value) && value.every(isString)),
    "a list of strings",
  );
  check("order", optional(Number.isFinite), "a number");
  check("githubURL", optional(isString), "a string");
  check("previewURL", optional(isString), "a string");
}

function toSummary<K extends Kind>(
  kind: K,
  doc: RawDocument,
): Summary<K> {
  validate(kind, doc);
  const { slug, frontmatter, markdown } = doc;
  const data = frontmatter as Record<string, any>;
  const base = {
    slug,
    href: contentConfig[kind].path + slug,
    title: data.title,
    excerpt: data.excerpt,
  };
  if (kind === "page") return base as Summary<K>;

  const dated = {
    ...base,
    date: data.date,
    image: data.image ?? "",
    keywords: data.keywords ?? "",
    ...(data.description && { description: data.description }),
  };
  if (kind === "blog") {
    const { text, words, minutes } = readTime(markdown);
    return { ...dated, readingTime: { text, words, minutes } } as Summary<K>;
  }
  return {
    ...dated,
    tools: data.tools ?? [],
    githubURL: data.githubURL,
    previewURL: data.previewURL,
  } as Summary<K>;
}

type Node = { type: string; value?: string; depth?: number; children?: Node[] };

/* Images and raw HTML put no text in the rendered heading. */
const textOf = (node: Node): string =>
  node.type === "text" || node.type === "inlineCode"
    ? node.value!
    : (node.children?.map(textOf).join("") ?? "");

const headingsIn = (node: Node): Node[] =>
  node.type === "heading"
    ? [node]
    : (node.children ?? []).reduce<Node[]>(
        (found, child) => found.concat(headingsIn(child)),
        [],
      );

/*
 * Parses as the renderer does and slugs as rehype-slug does, so the anchors
 * match the page.
 */
function toHeadings(markdown: string): Heading[] {
  const slugger = new GithubSlugger();

  return headingsIn(fromMarkdown(markdown))
    .map((node) => {
      const text = textOf(node);
      return {
        depth: node.depth as Heading["depth"],
        anchor: slugger.slug(text),
        text: text.trim(),
      };
    })
    .filter(({ depth }) => depth >= 2);
}

export function createContent(source: ContentSource) {
  const published = (kind: Kind) =>
    source(kind).filter((doc) => {
      expect(
        doc,
        "published",
        (value) => typeof value === "boolean",
        "true or false",
      );
      return doc.frontmatter.published;
    });

  return {
    /* Projects keep their hand-picked `order`; everything else is newest first. */
    list<K extends Kind>(kind: K): Summary<K>[] {
      return published(kind)
        .sort((a: any, b: any) => {
          const x = a.frontmatter;
          const y = b.frontmatter;
          const byOrder =
            kind === "project" ? (x.order ?? 0) - (y.order ?? 0) : 0;
          return byOrder || String(y.date).localeCompare(String(x.date));
        })
        .map((doc) => toSummary(kind, doc));
    },

    get<K extends Kind>(kind: K, slug: string) {
      const doc = published(kind).find((doc) => doc.slug === slug);
      if (!doc) throw new Error(`${kind}/${slug}: not found`);
      return {
        ...toSummary(kind, doc),
        headings: toHeadings(doc.markdown),
        markdown: doc.markdown,
      };
    },
  };
}
