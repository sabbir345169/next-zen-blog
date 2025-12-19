import Link from "next/link";
import React from "react";
import { User } from "lucide-react";

// 🔥 নতুন: User আইকন ইম্পোর্ট করা হলো

// components/ArticleCardHorizontal2.jsx (সংশোধিত)

// Link ইম্পোর্ট করা হলো (যদি এটি Next.js প্রজেক্ট হয়, তবে <a> ট্যাগ-এর পরিবর্তে Link ব্যবহার করা ভালো)

// Date formatting helper
const formatDate = (dateString) => {
    if (!dateString) return 'Date N/A';
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) {
        return 'Invalid Date';
    }
};


const ArticleCardHorizontal2 = ({ 
    category = 'Uncategorized', 
    title = 'No Title Provided', 
    // 🔥 ফিক্স: নতুন প্রপস যোগ করা হয়েছে
    categorySlug,
    articleSlug,
    // পূর্বের slug প্রপটি বাদ দেওয়া হলো বা articleSlug-এর জন্য ব্যবহার করা হলো
    slug, 
    // অন্যান্য প্রপস
    image, 
    summary, 
    authorName, 
    // 🔥 REMOVED: authorImage প্রপটি আর ব্যবহার করা হচ্ছে না
    authorImage, 
    publishedDate // যদি RelatedReadsSection থেকে পাঠানো হয়
}) => {
    
    // 🔥 URL ফিক্স: এখন categorySlug এবং articleSlug ব্যবহার করে সঠিক URL তৈরি হবে
    // articleSlug ডেটা সার্ভার থেকে article.slug নামে আসছিল
    const finalArticleSlug = articleSlug || slug || 'missing-article-slug';
    const finalCategorySlug = categorySlug || 'uncategorized';

    // ✅ আকাঙ্ক্ষিত URL: /article/[categorySlug]/[articleSlug]
    const articleHref = `/article/${finalCategorySlug}/${finalArticleSlug}`; 
    
    // ইমেজ এর জন্য সেফটি ফলব্যাক
    const finalImage = image || '/Assets/images/default_cover.jpg';
    
    // অথর এর জন্য সেফটি ফলব্যাক (শুধুমাত্র নাম ব্যবহার করা হবে)
    const finalAuthorName = authorName || 'Anonymous';
    
    // 🔥 ডিজাইন ফিক্স: flex-col md:flex-row বাদ দেওয়া হলো এবং h-full করে গ্রিড ডিজাইনের জন্য প্রস্তুত করা হলো
    return (
        // Link ট্যাগ দিয়ে পুরো কার্ডটিকে মুড়ে দেওয়া হলো
        <Link 
            href={articleHref} 
            // 🔥 ক্লাস পরিবর্তন: এখন এই কার্ডটি উল্লম্ব বিন্যাসে থাকবে (Grid-এর জন্য)
            className="flex flex-col bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-indigo-500/50 dark:hover:shadow-yellow-400/30 h-full"
        >
            
            {/* ইমেজ সেকশন (উপরে) */}
            <div className="h-48 overflow-hidden">
                <img 
                    src={finalImage} 
                    alt={title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    onError={(e) => { e.target.onerror = null; e.target.src="/Assets/images/default_cover.jpg" }}
                />
            </div>

            {/* টেক্সট কন্টেন্ট (নিচে) */}
            <div className="p-4 flex flex-col justify-between flex-grow">
                <div>
                    {/* Category Tag (Category Slug নয়, Category Name) */}
                    <p className="text-sm font-semibold uppercase tracking-wider text-yellow-600 dark:text-yellow-400">
                        {category}
                    </p>
                    
                    {/* Title */}
                    <h2 className="mt-1 text-xl font-bold text-gray-900 dark:text-gray-100 line-clamp-2">
                        {title}
                    </h2>
                    
                    {/* Summary */}
                    <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm line-clamp-3">
                        {summary || 'সংক্ষিপ্ত সারমর্ম এখানে প্রদর্শিত হবে।'}
                    </p>
                </div>

                {/* লেখক সেকশন */}
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center text-sm text-gray-500 dark:text-gray-400">
                    {/* 🔥 ফিক্স: Author Image-এর পরিবর্তে User Icon ব্যবহার */}
                    <User className="w-5 h-5 mr-2" />
                    <span>By {finalAuthorName}</span>
                    {publishedDate && (
                        <span className="ml-4">
                            {formatDate(publishedDate)}
                        </span>
                    )}
                </div>
            </div>
            
        </Link>
    );
};

export default ArticleCardHorizontal2;