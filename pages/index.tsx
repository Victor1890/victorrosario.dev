// Page Components START----------

import { headingFromLeft } from "@content/FramerMotionVariants";

import AnimatedHeading from "@components/FramerMotion/AnimatedHeading";
import { FrontMatter } from "@lib/types";
import BlogsSection from "@components/Home/BlogsSection";
import Contact from "@components/Contact";
import HeroSection from "@components/Home/HeroSection";
import Metadata from "@components/MetaData";
import React from "react";
import Script from "next/script";
import SkillSection from "@components/Home/SkillSection";
import generateSitemap from "@lib/sitemap";
import { getAllMeta } from "@lib/content";
import getRSS from "@lib/generateRSS";
import pageMeta from "@content/meta";
import siteConfig, { featuredSocialLinks } from "@content/siteConfig";

export default function Home({
  blogs,
  totalBlogs,
}: {
  blogs: FrontMatter[];
  totalBlogs: number;
}) {
  return (
    <>
      <Metadata
        title={pageMeta.home.title}
        description={pageMeta.home.description}
        previewImage={pageMeta.home.image}
        keywords={pageMeta.home.keywords}
      />
      <Script
        id="person-jsonld"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: siteConfig.person.name,
            url: siteConfig.url,
            jobTitle: siteConfig.person.role,
            sameAs: featuredSocialLinks.map((link) => link.url),
            description: siteConfig.description,
          }),
        }}
      />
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

export function HomeHeading({ title }: { title: React.ReactNode | string }) {
  return (
    <AnimatedHeading
      className="w-full my-2 text-2xl sm:text-3xl font-bold text-left font-inter"
      variants={headingFromLeft}
    >
      {title}
    </AnimatedHeading>
  );
}

export async function getStaticProps() {
  const blogs = getAllMeta("blogs");

  if (process.env.NEXT_PHASE === "phase-production-build") {
    getRSS();
    generateSitemap();
  }

  return { props: { blogs: blogs.slice(0, 3), totalBlogs: blogs.length } };
}
