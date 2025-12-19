"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Calendar, Clock, Loader2, User } from "lucide-react";

// SuggestedPosts.jsx (সংশোধিত)

// ... formatPublishedDate এবং getArticleUrl ফাংশন অপরিবর্তিত ...

// প্রকাশিত তারিখকে সংক্ষিপ্ত ইংরেজি ফরম্যাটে রূপান্তর
const formatPublishedDate = (dateString) => {
    try {
        const date = new Date(dateString); 
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch (e) {
        return "Unknown Date";
    }
};

// ✅ URL ফাংশন (ফিক্সড - এখন categorySlug ব্যবহার করবে)
const getArticleUrl = (categorySlug, permalink) => {
    // 🔥 FIX: categorySlug-কে category?.slug বা categorySlug আর্গুমেন্ট থেকে নেওয়া হবে
    const safeCategorySlug = categorySlug || 'missing-category';
    const safePermalink = permalink || 'missing-permalink';
    // আউটপুট: /article/category-slug/article-permalink
    return `/article/${safeCategorySlug}/${safePermalink}`; 
}


// --- SuggestedPosts Component (Client Component) ---
// loading prop যোগ করা হলো
const SuggestedPosts = ({ relatedPosts, loading = false, children }) => {
    
    // 1. লোডিং স্টেট হ্যান্ডেল করা
    if (loading) {
        return (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 text-center min-h-[150px] flex items-center justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-red-500 dark:text-teal-400 mr-2" />
                <span className="text-gray-600 dark:text-gray-400">Loading suggested posts...</span>
            </div>
        );
    }
    
    // 2. ডেটা না থাকলে হ্যান্ডেল করা
    if (!relatedPosts || relatedPosts.length === 0) {
        // যদি কোনো পোস্ট না থাকে, তবে কেবল children রেন্ডার করবে বা একটি ফাঁকা কন্টেইনার
        return (
            <div className="space-y-6">
                {children}
                <div className="text-center text-sm text-gray-500 dark:text-gray-400 p-4 border rounded-lg dark:border-gray-700">
                    No suggested articles found for this post.
                </div>
            </div>
        );
    }

    // 3. সফল রেন্ডার
    return (
        // মূল কন্টেইনার হিসেবে div ব্যবহার করা হলো
        <div className="space-y-6">
            {children}
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 border-b pb-2 dark:border-gray-700">
                    Suggested Reading
                </h3>
                
                {/* পোস্ট কার্ডের গ্রিড */}
                <div className="space-y-4">
                    {relatedPosts.map((post) => {
                        // ** 🔥 FIX: post.category.slug থেকে categorySlug নেওয়া হলো **
                        const categorySlug = post.category?.slug || 'missing-category';
                        
                        const articleUrl = getArticleUrl(categorySlug, post.permalink);
                        const readTime = post.readTime || '5 min read';
                        
                        return (
                            <div key={post._id || post.permalink} className="flex items-start space-x-4 border-b last:border-b-0 py-2">
                                {/* Image (Left side) */}
                                <div className="relative w-20 h-20 flex-shrink-0">
                                    <Image
                                        src={post.coverPhotoUrl || '/images/default-suggested.jpg'}
                                        alt={post.title}
                                        fill
                                        sizes="80px"
                                        style={{ objectFit: 'cover' }}
                                        className="rounded-lg"
                                    />
                                </div>
                                
                                {/* Content (Right side) */}
                                <div className="flex-grow flex flex-col justify-between">
                                    {/* Title */}
                                    <Link href={articleUrl} className="text-base font-semibold text-gray-800 dark:text-gray-200 hover:text-red-500 dark:hover:text-teal-400 transition line-clamp-2">
                                        {post.title}
                                    </Link>
                                    
                                    {/* Meta Data */}
                                    <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400 mt-1">
                                        {/* Read Time */}
                                        <div className="flex items-center">
                                            <Clock className="w-4 h-4 mr-1 text-red-500 dark:text-teal-400" />
                                            <span>{readTime}</span>
                                        </div>
                                        {/* Date */}
                                        <div className="flex items-center">
                                            <Calendar className="w-4 h-4 mr-1 text-red-500 dark:text-teal-400" />
                                            <span>{formatPublishedDate(post.publishedDate)}</span>
                                        </div>
                                    </div>
                                        
                                    {/* Read More Button (Link) - Restored */}
                                    <Link
                                        href={articleUrl} 
                                        className="mt-auto inline-flex items-center text-red-500 dark:text-teal-400 hover:text-red-600 dark:hover:text-teal-500 text-sm font-medium transition pt-2"
                                    >
                                        Read More &rarr;
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            
        </div>
    );
};

export default SuggestedPosts;