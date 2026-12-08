import { generateFeed } from "@/modules/editorial/server";

export const dynamic = "force-static";

export function GET() {
  return new Response(generateFeed(), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
