"use client";

import { motion } from "framer-motion";
import PageHeader from "@/shared/components/PageHeader";
import utilities from "../constants/utilitiesData";
import UtilitySection from "../components/UtilitySection";

export default function Utilities() {
  return (
    <>

      <PageHeader
        watermark="/uses"
        eyebrow="Setup — 001"
        title={utilities.title}
        description={utilities.description}
        className="pb-32"
      >
        {/* ── Sections ── */}
        <div className="flex flex-col gap-16">
          {utilities.data.map((utility, index) => (
            <UtilitySection key={index} utility={utility} index={index} />
          ))}
        </div>

        {/* ── Last updated ── */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 font-mono text-[10px] tracking-[0.35em] uppercase text-gray-600 dark:text-gray-400"
        >
          Last updated — {utilities.lastUpdate}
        </motion.p>
      </PageHeader>
    </>
  );
}
