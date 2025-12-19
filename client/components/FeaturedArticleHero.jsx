"use client";
import React, { useEffect, useState } from "react";

// components/FeaturedArticleHero.jsx


// .env.local থেকে API Base URL ব্যবহার করা হলো
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";
const API_ENDPOINT = `${API_BASE_URL}/featured-hero`; // ✅ নতুন API Endpoint

// categorySlug prop হিসেবে গ্রহণ করবে
const FeaturedArticleHero = ({ categorySlug }) => {
    const [heroData, setHeroData] = useState(null); 
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!categorySlug) return setIsLoading(false);

        const fetchHeroData = async () => {
            try {
                // Fetch URL: http://localhost:5000/api/featured-hero/fasion
                const response = await fetch(`${API_ENDPOINT}/${categorySlug}`); 
                if (!response.ok) throw new Error(`Status: ${response.status}`);
                
                const result = await response.json(); 
                setHeroData(result.data || null);
            } catch (error) {
                console.error(`Error fetching featured hero for ${categorySlug}:`, error.message);
                setHeroData(null);
            } finally {
                setIsLoading(false);
            }
        };

        fetchHeroData();
    }, [categorySlug]); 

    // লোডিং বা ডেটা না থাকলে, অথবা পাবলিশ না হলে কিছু ডিসপ্লে হবে না
    if (isLoading || !heroData || !heroData.isPublished) {
        return isLoading ? (
             // লোডিং এর জন্য একটি সিম্পল স্কেলেটন 
            <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="h-96 md:h-[500px] bg-gray-200 dark:bg-gray-800 rounded-xl shadow-xl animate-pulse"></div>
            </article>
        ) : null;
    }

    const { imageURL, heroTitle, heroDescription, altText, categorySlug: fetchedSlug } = heroData;

    // ক্যাপিটালাইজড ডিসপ্লে নাম
    const displayCategory = fetchedSlug ? fetchedSlug.charAt(0).toUpperCase() + fetchedSlug.slice(1) : 'Category';
    const finalImageURL = imageURL || "/Assets/images/default_hero.jpg"; 
    
    return (
        <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-xl shadow-2xl 
                transition-all duration-500 
                hover:shadow-3xl hover:shadow-indigo-500/80 
                dark:hover:shadow-red-700/80"> {/* ✅ হোভার শ্যাডো স্টাইল পরিবর্তন ও ডার্ক মোডে লাল রঙ যোগ করা হলো */}
                
                {/* ইমেজ এবং ওভারলে */}
                <div 
                    className="h-96 md:h-[500px] bg-cover bg-center" 
                    style={{ backgroundImage: `url(${finalImageURL})` }} 
                    role="img"
                    aria-label={altText || heroTitle}
                >
                    <div className="absolute inset-0 bg-black/50 dark:bg-black/70 transition duration-500"></div>
                </div>

                {/* টেক্সট কন্টেন্ট */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:p-16">
                    
                    {/* শিরোনাম - ✅ নতুন ফন্ট, বড় সাইজ এবং বোল্ড স্টাইল যোগ করা হলো */}
                    <h1 className="
                        mt-2 
                        text-4xl sm:text-5xl lg:text-7xl 
                        font-extrabold leading-tight 
                        text-white dark:text-gray-50
                        tracking-tight
                        font-serif 
                        drop-shadow-lg
                    ">
                        {heroTitle}
                    </h1>
                    
                    {/* সারসংক্ষেপ/প্যারাগ্রাফ - ✅ নতুন ফন্ট, স্টাইল এবং রেসপনসিভনেস */}
                    <p className="
                        mt-4 
                        max-w-xl 
                        text-lg sm:text-xl 
                        text-gray-100 dark:text-gray-200 
                        font-medium 
                        font-sans
                        leading-relaxed
                    ">
                        {heroDescription}
                    </p>
                </div>
            </div>
        </article>
    );
};

export default FeaturedArticleHero;