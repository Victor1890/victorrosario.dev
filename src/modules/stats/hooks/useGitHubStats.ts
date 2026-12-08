import useSWR from "swr";
import fetcher from "@/shared/libs/fetcher";
import {
  CONTRIBUTIONS_ENDPOINT,
  SUMMARY_ENDPOINT,
} from "../constants/statsConfig";
import type { ContributionActivity, GitHubSummary } from "../libs/types";

// Retrying against a rate limit only makes it last longer.
const options = { shouldRetryOnError: false };

export const useGitHubSummary = () =>
  useSWR<GitHubSummary>(SUMMARY_ENDPOINT, fetcher, options);

export const useContributionActivity = () =>
  useSWR<ContributionActivity>(CONTRIBUTIONS_ENDPOINT, fetcher, options);
