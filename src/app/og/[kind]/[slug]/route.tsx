import { ImageResponse } from "next/og";
import siteConfig from "@/content/siteConfig";
import { listEntries } from "@/modules/editorial/server";

/* Share images, drawn at build time for entries that have no `image`. */
export const dynamic = "force-static";
export const dynamicParams = false;

const kinds = ["blog", "project"] as const;

export const generateStaticParams = () =>
  kinds.flatMap((kind) =>
    listEntries(kind)
      .filter((entry) => !entry.image)
      .map(({ slug }) => ({ kind, slug })),
  );

export async function GET(
  _: Request,
  { params }: { params: Promise<{ kind: string; slug: string }> },
) {
  const { kind, slug } = await params;
  const entry = listEntries(kind as (typeof kinds)[number]).find(
    (item) => item.slug === slug,
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#181A1B",
          color: "#fff",
        }}
      >
        <div style={{ fontSize: 68, lineHeight: 1.2 }}>{entry?.title}</div>
        <div style={{ fontSize: 32, color: "#9ca3af" }}>
          {`${siteConfig.person.name} · ${siteConfig.person.role}`}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
