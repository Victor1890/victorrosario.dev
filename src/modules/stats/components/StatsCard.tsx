export default function StatsCard({
  title,
  value,
}: {
  title: string;
  value?: string | number;
}) {
  return (
    <div className="group grow basis-32 flex flex-col justify-center p-5 bg-white dark:bg-darkPrimary hover:bg-gray-50 dark:hover:bg-black/20 transition-colors duration-200">
      <p className="text-[10px] font-mono tracking-[0.35em] uppercase text-gray-600 dark:text-gray-400 mb-2">
        {title}
      </p>
      <div className="text-3xl font-black text-gray-900 dark:text-white leading-none">
        {value ?? (
          <div className="h-7 w-20 bg-gray-200 dark:bg-darkBorder animate-pulse" />
        )}
      </div>
    </div>
  );
}
