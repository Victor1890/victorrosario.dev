export default function Logo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <text
        x="16"
        y="23"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fill="currentColor"
      >
        VR
      </text>
    </svg>
  );
}
