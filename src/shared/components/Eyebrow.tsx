/* Short rule and small label that sits above a heading. */
export default function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-px w-5 bg-gray-400 dark:bg-gray-600 shrink-0" />
      <span className="font-mono text-[10px] tracking-[0.45em] uppercase text-gray-600 dark:text-gray-400">
        {children}
      </span>
    </div>
  );
}
