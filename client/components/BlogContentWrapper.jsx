"use client";
import React from "react";
import dynamic from "next/dynamic";

// BlogContent কম্পোনেন্টটিকে dynamic/Lazy Load করা হলো, ssr: false সহ
// Note: Path should be correct: '@/components/BlogContent'
const DynamicBlogContent = dynamic(() => import('@/components/BlogContent'), { 
    ssr: false, 
    loading: () => (
        <div className="text-center py-10">
            <div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-6 w-1/3 mb-4 mx-auto rounded"></div>
            <div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-4 w-2/3 mb-2 mx-auto rounded"></div>
            <div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-4 w-1/2 mx-auto rounded"></div>
            <p className="text-gray-500 dark:text-gray-400 mt-4 italic">Loading Blog Content...</p>
        </div>
    )
});

/**
 * Server Component (page.jsx) থেকে BlogContent লোড করার জন্য Wrapper.
 * এটি Client side-এ Lazy Loading এবং SSR Off নিশ্চিত করে।
 */
const BlogContentWrapper = ({ content, postId }) => {
    return (
        <div className="space-y-8">
            
            {/* 1. Main Blog Content (Lazy Loaded) */}
            <DynamicBlogContent content={content} />
            
            {/* Ad Slots in Content (Optional, can be placed here or in page.jsx) */}
            
            {/* 2. Comment Form (Simplified - kept inline for now) */}
            <div className="mt-8 p-6 bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                 <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Leave a Comment</h3>
                 <textarea
                    className="w-full p-4 border rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-red-500 focus:border-red-500 transition"
                    rows="3"
                    placeholder="আপনার মন্তব্য লিখুন..."
                ></textarea>
                <button className="mt-3 px-6 py-2 bg-red-500 text-white font-semibold rounded-full hover:bg-red-600 transition duration-300">মন্তব্য পোস্ট করুন</button>
            </div>
            
        </div>
    );
};

export default BlogContentWrapper;