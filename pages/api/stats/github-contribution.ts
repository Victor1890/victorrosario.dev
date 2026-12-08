import { NextApiRequest, NextApiResponse } from "next";
import { getGithubContribution } from "../../../lib/github";

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse
) {
  // GitHub's GraphQL API requires a token.
  if (!process.env.GITHUB_TOKEN) {
    return res.status(503).json({ error: "GITHUB_TOKEN is not set" });
  }
  const data = await getGithubContribution();

  res.setHeader(
    "Cache-Control",
    "public, s-maxage=86400, stale-while-revalidate=43200"
  );

  return res.status(200).json(data);
}
