// ArticlePageWrapper.jsx

"use client";
import ArticleCardHorizontal from "../../../components/ArticleCardHorizontal.jsx";
import ArticleCardLargeFooter from "../../../components/ArticleCardLargeFooter.jsx";
import FeaturedArticleHero from "../../../components/FeaturedArticleHero.jsx";
import React, { useEffect, useState } from "react";
import SidebarCustomAd from "../../../components/SidebarCustomAd.jsx";
import SidebarTopTopics from "../../../components/SidebarTopTopics.jsx";
import YourNextReadFooter from "../../../components/YourNextReadFooter.jsx";
// 🎯 নতুন ইম্পোর্ট: আপনার ডাইনামিক রিলেটেড রিডস সেকশন
import RelatedReadsSection from "../../../components/RelatedReadsSection.jsx"; 


// এই কম্পোনেন্টটি Server Component (page.jsx) থেকে আসা props গ্রহণ করে
const ArticlePageWrapper = ({ initialCategorySlug }) => {
    // ১. থিম স্টেট ম্যানেজমেন্ট (ডার্ক/লাইট মোড)
    // 💡 যেহেতু আপনি আপনার অ্যাপে গ্লোবাল থিম কনটেক্সট ব্যবহার করছেন, 
    // ArticlePageWrapper-এর এই লোকাল থিম লজিকটি (state, useEffect, toggleTheme) 
    // সম্ভবত অপ্রয়োজনীয়, কিন্তু আপনার নির্দেশ অনুযায়ী, আমি এই লজিকটি অক্ষত রাখছি, 
    // শুধু বাটনটি সরিয়ে দিচ্ছি।
    const [theme, setTheme] = useState('light');
    
    // Server থেকে আসা categorySlug ব্যবহার করা হলো
    const currentCategorySlug = initialCategorySlug;

    // useEffect দিয়ে থিম টগল এবং HTML ট্যাগ আপডেট করার লজিক
    useEffect(() => { /* ... (Theme logic) ... */ }, [theme]); 

    // থিম টগল ফাংশন
    const toggleTheme = () => { /* ... (Theme toggle logic) ... */};


    return (
        // মূল থিম ক্লাস সেট করা
        <div className={theme}>
            {/* ডার্ক/লাইট মোডের জন্য ব্যাকগ্রাউন্ড কালার */}
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-500 pb-20">
                
                {/* ১. প্রধান হিরো সেকশন */}
                <header className="pt-8 pb-10">
                    {/* ❌ থিম টগল করার জন্য ডামি বাটনটি সরিয়ে দেওয়া হলো */}
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-end mb-4">
                        {/* পূর্বের কোড:
                        <button 
                            onClick={toggleTheme}
                            className="p-2 rounded-full text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition duration-150 ease-in-out shadow-md"
                        >
                            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
                        </button>
                        */}
                    </div>

                    <FeaturedArticleHero 
                        title={`Explore ${currentCategorySlug.charAt(0).toUpperCase() + currentCategorySlug.slice(1)}`}
                        tagline="Handpicked articles to inspire and educate."
                        categorySlug={currentCategorySlug}
                    />

                </header>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    <main className="mt-12">
                        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-12">
                            {/* মেইন কন্টেন্ট কলাম - lg:col-span-9 */}
                            <div className="lg:col-span-9 space-y-12">
                                
                                {/* ১. Article List Section (ArticleCardHorizontal কম্পোনেন্ট) */}
                                <section className="mt-10">
                                    <h3 className="text-3xl font-extrabold text-gray-900 dark:text-gray-50 mb-6 border-b-2 border-indigo-500/50 pb-2">
                                        All Articles in <span className="capitalize text-indigo-600 dark:text-yellow-400">{currentCategorySlug}</span>
                                    </h3>
                                    
                                    {/* 🔥 ফিক্স: ArticleCardHorizontal কম্পোনেন্টে categorySlug প্রপসটি পাস করা হলো */}
                                    <ArticleCardHorizontal 
                                        categorySlug={currentCategorySlug} 
                                        title={`Top Stories in ${currentCategorySlug}`} 
                                        limit={10} 
                                    />

                                </section>
                                
                                {/* ২. 🚨 আপডেট: ডেমো সেকশনের পরিবর্তে ডাইনামিক RelatedReadsSection ব্যবহার করা হলো */}

                                {/* 🎯 ডাইনামিক সেকশন: RelatedReadsSection */}
                                <RelatedReadsSection categorySlug={currentCategorySlug} />
                                
                            </div>

                            {/* সাইডবার কলাম - lg:col-span-3 */}
                            <aside className="lg:col-span-3 mt-12 lg:mt-0 space-y-12">
                                
                                {/* ৬. SidebarTopTopics */}
                                <SidebarTopTopics categorySlug={currentCategorySlug} />

                                {/* ৭. SidebarCustomAd */}
                                <SidebarCustomAd />
                            </aside>

                        </div>
                    </main>

                    {/* ৮. YourNextReadFooter */}
                    <div className="mt-20">
                        <YourNextReadFooter />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ArticlePageWrapper;