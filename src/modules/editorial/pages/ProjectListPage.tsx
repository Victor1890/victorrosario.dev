"use client";

import Project from "@/modules/editorial/components/ProjectCard";
import PageHeader from "@/shared/components/PageHeader";
import type { Project as ProjectEntry } from "../libs/core";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

export default function Projects({ projects }: { projects: ProjectEntry[] }) {
  return (
    <>

      <PageHeader
        watermark="work"
        eyebrow="Projects — 001"
        title="Projects"
        description={`I've built various projects ranging from simple experiments to complex applications. ${projects.length} featured here.`}
        className="pb-24"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {projects.map((project, index) => (
            <Project
              key={project.slug}
              project={project}
              featured={index === 0}
            />
          ))}
        </motion.div>
      </PageHeader>
    </>
  );
}
