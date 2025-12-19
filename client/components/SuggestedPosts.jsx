"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Calendar, User } from "lucide-react";

// প্রকাশিত তারিখকে সংক্ষিপ্ত ইংরেজি ফরম্যাটে রূপান্তর
const formatPublishedDate = (dateString) => {
    try {
        const date = new Date(dateString); 
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch (e) {
        return "Unknown Date";
    }
};

// --- SuggestedPosts Component (Client Component) ---
const SuggestedPosts = ({ relatedPosts, children }) => {
    
    // API থেকে আসা ডেটা স্ট্রাকচার:
    // post = { _id, title, publishedDate, author, coverPhotoUrl, categorySlug, permalink, coverPhotoAlt }

    return (
        // এই aside ট্যাগটি Single Article Page-এর রাইট সাইডবার হিসেবে ব্যবহৃত হবে
        <aside className="lg:w-1/3 xl:w-1/4 sticky top-6 h-fit space-y-8 order-1 lg:order-2">
            
            {/* Sidebar Ads (Passed as Children) - যদি থাকে */}
            <div className="space-y-6">
                {children}
            </div>
            
            {/* Suggested Posts Section */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-6 border-b-2 border-red-500 pb-2">
                    Suggested Articles
                </h3>
                <div className="space-y-6">
                    {/* এখানে শুধুমাত্র Admin থেকে যোগ করা আসল ডেটা রেন্ডার হবে */}
                    {relatedPosts && relatedPosts.length > 0 ? (
                        relatedPosts.slice(0, 5).map((post) => ( // সর্বোচ্চ ৫টি দেখাবে
                            <div key={post._id} className="group flex gap-4 items-start pb-4 border-b dark:border-gray-700 last:border-b-0">
                                
                                {/* 1. Cover Photo */}
                                <Link 
                                    href={`/article/${post.categorySlug}/${post.permalink}`}
                                    className="w-24 h-16 flex-shrink-0 relative overflow-hidden rounded-lg block"
                                >
                                    {post.coverPhotoUrl ? (
                                        <Image
                                            src={post.coverPhotoUrl}
                                            alt={post.coverPhotoAlt || post.title}
                                            fill
                                            style={{ objectFit: 'cover' }}
                                            sizes="100px"
                                            className="group-hover:scale-105 transition-transform duration-300"
                                        />
                                    ) : (
                                        // যদি কভার ফটো না থাকে
                                        <div className="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs text-gray-500 dark:text-gray-400">
                                            No Image
                                        </div>
                                    )}
                                </Link>
                                
                                {/* 2. Details (Title, Meta, Read More) */}
                                <div className="flex-1 min-w-0">
                                    {/* Post Title */}
                                    <Link 
                                        href={`/article/${post.categorySlug}/${post.permalink}`} // ✅ সঠিক URL ফরম্যাট
                                        className="text-base font-semibold text-gray-800 dark:text-gray-200 hover:text-red-500 dark:hover:text-red-400 transition leading-tight line-clamp-2"
                                        title={post.title}
                                    >
                                        {post.title}
                                    </Link>
                                    
                                    {/* Metadata: Date and Author */}
                                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-1 flex flex-wrap gap-x-3 gap-y-1">
                                        <div className="flex items-center">
                                            <Calendar className="w-3 h-3 mr-1 text-red-500" />
                                            <span>{formatPublishedDate(post.publishedDate)}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <User className="w-3 h-3 mr-1 text-red-500" />
                                            <span>{post.author || 'Admin'}</span>
                                        </div>
                                    </div>
                                    
                                    {/* Read More Button (Link) */}
                                    <Link
                                        href={`/article/${post.categorySlug}/${post.permalink}`} // ✅ সঠিক URL ফরম্যাট
                                        className="mt-2 inline-flex items-center text-red-500 hover:text-red-600 dark:hover:text-red-400 text-sm font-medium transition"
                                    >
                                        Read More
                                    </Link>
                                </div>
                            </div>
                        ))
                    ) : (
                        // কোনো পোস্ট না থাকলে
                        <p className="text-gray-500 dark:text-gray-400 text-sm italic py-4">
                            No suggested posts found.
                        </p>
                    )}
                </div>
            </div>
            
        </aside>
    );
};

export default SuggestedPosts;