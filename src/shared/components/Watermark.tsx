/* Large decorative word or number behind a heading. */
export default function Watermark({
  children,
  size = "clamp(5rem, 16vw, 13rem)",
  strong = false,
  className,
}: {
  children: React.ReactNode;
  /* CSS font-size. */
  size?: string;
  /* Darker top edge in light mode, for page titles. */
  strong?: boolean;
  /* Position inside the nearest positioned parent. */
  className: string;
}) {
  return (
    <div
      className={`absolute ${className} font-black select-none pointer-events-none leading-none tracking-tighter bg-linear-to-b ${
        strong ? "from-gray-300" : "from-gray-200"
      } to-gray-50 dark:from-darkWatermark dark:to-darkPrimary bg-clip-text text-transparent`}
      style={{ fontSize: size }}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}
