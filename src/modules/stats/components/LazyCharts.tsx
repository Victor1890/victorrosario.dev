"use client";

import { ReactNode, useRef } from "react";
import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import type { ContributionActivity } from "../libs/types";

const Calendar = dynamic(() => import("./ContributionCalendar"), { ssr: false });
const Graph = dynamic(() => import("./GitHubActivityGraph"), { ssr: false });

/* Chart code loads only when the reader gets close to it. */
function WhenNear({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "200px" });
  return (
    <div ref={ref} className={className}>
      {near && children}
    </div>
  );
}

export default function LazyCharts({
  activity,
}: {
  activity: ContributionActivity | null;
}) {
  return (
    <>
      <WhenNear className="mb-12 min-h-[180px]">
        <Calendar />
      </WhenNear>
      {activity && (
        <WhenNear className="min-h-[420px]">
          <Graph activity={activity} />
        </WhenNear>
      )}
    </>
  );
}
