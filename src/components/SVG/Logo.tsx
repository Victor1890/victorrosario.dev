import { motion } from "framer-motion";

/* "VR" in one stroke: the V's right arm is also the R's top. Draws itself on load. */
export default function Logo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        d="M7 14L21 49L35 14H46A10.5 10.5 0 0 1 46 35H35M35 14V52M45 35L57 52"
        stroke="currentColor"
        strokeWidth="6.5"
      />
    </svg>
  );
}
