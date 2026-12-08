import type { Metadata } from "next";
import PageNotFound from "@/shared/components/PageNotFound";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "You are lost in Space !!!",
};

export default function NotFound() {
  return <PageNotFound />;
}
