"use client";

import { FrontMatter } from "@lib/types";
import BlogsSection from "@components/Home/BlogsSection";
import Contact from "@components/Contact";
import HeroSection from "@components/Home/HeroSection";
import SkillSection from "@components/Home/SkillSection";

export default function Home({
  blogs,
  totalBlogs,
}: {
  blogs: FrontMatter[];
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
