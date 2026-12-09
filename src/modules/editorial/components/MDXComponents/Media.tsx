import type { ComponentPropsWithoutRef } from "react";

/* Markdown has no video syntax, so `![label](clip.mp4)` becomes a player. */
export default function Media({
  src,
  alt = "",
  ...props
}: ComponentPropsWithoutRef<"img">) {
  if (typeof src === "string" && src.endsWith(".mp4"))
    return (
      <video
        src={src}
        poster={src.replace(/mp4$/, "jpg")}
        aria-label={alt}
        controls
        loop
        muted
        playsInline
        preload="none"
        className="mx-auto w-full rounded-md"
      />
    );

  return <img src={src} alt={alt} loading="lazy" decoding="async" {...props} />;
}
