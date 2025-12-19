"use client";
import React from "react";

/**
 * ব্লগের মূল HTML কন্টেন্ট রেন্ডার করার জন্য একটি Client Component.
 * এটি ডেটাবেস থেকে আসা HTML স্ট্রিংটিকে রেন্ডার করতে dangerouslySetInnerHTML ব্যবহার করে।
 */
const BlogContent = ({ content }) => {
    // HTML স্টাইল করার জন্য Tailwind CSS classes
    const contentClasses = `
        prose dark:prose-invert 
        prose-lg 
        max-w-none 
        text-gray-700 dark:text-gray-300
        prose-headings:text-gray-900 prose-headings:dark:text-white
        prose-p:leading-relaxed
        prose-a:text-red-600 prose-a:dark:text-red-400 hover:prose-a:underline
    `;

    // যদি কন্টেন্ট না থাকে, একটি বার্তা দেখানো হবে
    if (!content) {
        return (
            <div className="p-8 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700 rounded-xl shadow-inner">
                <p className="text-lg text-yellow-800 dark:text-yellow-200 font-semibold">
                    No detailed blog content available for this post.
                </p>
            </div>
        );
    }

    // dangerouslySetInnerHTML ব্যবহার করে HTML স্ট্রিং রেন্ডার করা হলো
    return (
        <div 
            className={contentClasses}
            dangerouslySetInnerHTML={{ __html: content }}
        />
    );
};

export default BlogContent;