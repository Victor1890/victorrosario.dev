import path from "node:path";
import type { ComponentPropsWithoutRef } from "react";
import Image from "next/image";
import sizeOf from "image-size";

/* Intrinsic size of a file in public/, so the page reserves its space. */
const dimensions = (src: string) =>
  sizeOf(path.join(process.cwd(), "public", decodeURI(src)));

/* Markdown has no video syntax, so `![label](clip.mp4)` becomes a player. */
export default function Media({
  src,
  alt = "",
  ...props
}: ComponentPropsWithoutRef<"img">) {
  if (typeof src === "string" && src.endsWith(".mp4")) {
    const poster = src.replace(/mp4$/, "jpg");
    const { width, height } = dimensions(poster);
    return (
      <video
        src={src}
        poster={poster}
        width={width}
        height={height}
        aria-label={alt}
        controls
        loop
        muted
        playsInline
        preload="none"
        className="mx-auto h-auto w-full rounded-md"
      />
    );
  }

  // Remote images have no size at build time, so they stay plain <img>.
  if (typeof src !== "string" || !src.startsWith("/"))
    return <img src={src} alt={alt} loading="lazy" decoding="async" {...props} />;

  const { width, height } = dimensions(src);
  return (
    <Image
      src={src}
      alt={alt}
      title={props.title}
      width={width}
      height={height}
      sizes="(min-width: 768px) 768px, 100vw"
    />
  );
}
