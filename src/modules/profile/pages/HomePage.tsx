"use client";

import type { Post } from "@/modules/editorial";
import BlogsSection from "@/modules/profile/components/LatestPosts";
import Contact from "@/modules/profile/components/Contact";
import HeroSection from "@/modules/profile/components/Hero";
import SkillSection from "@/modules/profile/components/SkillsGrid";

export default function Home({
  blogs,
  totalBlogs,
}: {
  blogs: Post[];
  totalBlogs: number;
}) {
  return (
    <>
      <div className="relative w-full dark:bg-darkPrimary dark:text-gray-100">
        <HeroSection />

        {/* Content Sections */}
        <div className="w-full">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <SkillSection />
            <BlogsSection blogs={blogs} totalBlogs={totalBlogs} />
            <Contact />
          </div>
        </div>
      </div>
    </>
  );
}
