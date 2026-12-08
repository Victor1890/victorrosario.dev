import useReadingProgress from "../hooks/useReadingProgress";

export default function ScrollProgressBar() {
  const scroll = useReadingProgress();

  return (
    <div
      className="!fixed left-0 w-full h-1 bg-black dark:bg-white origin-top-left  transform duration-300  top-[57px]"
      style={{
        transform: `scale(${scroll},1)`,
        zIndex: 100,
      }}
    />
  );
}
