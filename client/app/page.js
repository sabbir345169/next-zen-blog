"use client";
import HeroSection from "@/components/HeroSection";
import LatestArticle from "@/components/LatestArticle";
import LatestBlog from "@/components/LatestBlog";
import Newsletter from "@/components/Newsletter";
import TopDestinations from "@/components/TopDestinations";
import TrekkerHighlights from "@/components/TrekkerHighlights";

// নতুন ৫টি কম্পোনেন্ট ইম্পোর্ট করা হলো
// GlobalSearchBar, HeroFeatured, ও আগের Newsletter রিমুভ করা হয়েছে

// app/page.jsx

export default function Home() {

  return (
    <div className="dark:bg-gray-900 bg-white dark:text-gray-100 min-h-screen transition-colors duration-500">
        
        {/* ১. Hero Section (ছবির উপরের অংশ) */}
        <HeroSection />
        
        {/* ২. Top Destinations (ছবির দ্বিতীয় সেকশন) */}
        <TopDestinations />
        
        {/* ৩. Latest Stories / Blogs (ছবির তৃতীয় সেকশন) */}
        <LatestArticle />
        <LatestBlog />
        
        {/* ৪. Trekker's Highlights (ছবির চতুর্থ সেকশন) */}
        <TrekkerHighlights />
        
        {/* ৫. Newsletter Component (ছবির সবচেয়ে নিচের CTA ব্যানার) */}
        <Newsletter />
        

    </div>
  );
}