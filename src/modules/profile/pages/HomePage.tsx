"use client";

import Contact from "@/modules/profile/components/Contact";
import HeroSection from "@/modules/profile/components/Hero";
import SkillSection from "@/modules/profile/components/SkillsGrid";

export default function Home({
  latestPosts,
}: {
  latestPosts: React.ReactNode;
}) {
  return (
    <>
      <div className="relative w-full dark:bg-darkPrimary dark:text-gray-100">
        <HeroSection />

        {/* Content Sections */}
        <div className="w-full">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <SkillSection />
            {latestPosts}
            <Contact />
          </div>
        </div>
      </div>
    </>
  );
}
