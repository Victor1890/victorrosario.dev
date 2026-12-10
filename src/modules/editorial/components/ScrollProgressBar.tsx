"use client";

import useScrollPercentage from "@/shared/hooks/useScrollPercentage";

export default function ScrollProgressBar() {
  const scroll = useScrollPercentage() / 100;

  return (
    <div
      className="fixed! left-0 w-full h-1 bg-black dark:bg-white origin-top-left  transform duration-300  top-[57px]"
      style={{
        transform: `scale(${scroll},1)`,
        zIndex: 100,
      }}
    />
  );
}
