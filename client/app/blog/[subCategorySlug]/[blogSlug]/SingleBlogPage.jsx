"use client";
import React, { useState } from "react";
import { Calendar, ChevronRight, Clock, ExternalLink, Heart, MessageSquare, Share2, User } from "lucide-react";

// app/blog/[...blogSlug]/SingleBlogPage.jsx


// --- 💡 Utility: Suggested Articles Component (Mocked for completeness) ---
const SuggestedArticles = ({ suggestions }) => {
    if (!suggestions || suggestions.length === 0) {
        return <div className="p-4 text-center text-gray-500 dark:text-gray-400">কোনো সম্পর্কিত কন্টেন্ট নেই।</div>;
    }
    
    // ডেমো স্টাইল/প্যাটার্ন, আপনার আসল কম্পোনেন্ট এখানে রিপ্লেস করুন
    return (
        <section className="mt-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white border-b pb-2">সম্পর্কিত পোস্ট</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {suggestions.map((suggestion, index) => (
                    <a 
                        key={index} 
                        href={`/blog/${suggestion.permalink}`} 
                        className="block rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow bg-white dark:bg-gray-800"
                    >
                        {suggestion.coverPhotoUrl && (
                            <img 
                                src={suggestion.coverPhotoUrl} 
                                alt={suggestion.coverPhotoAlt || suggestion.title} 
                                className="w-full h-40 object-cover"
                            />
                        )}
                        <div className="p-4">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">{suggestion.title}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-3">{suggestion.expertSummary}</p>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
};

// --- Utility: Content Renderer Component (Assumes raw HTML string) ---
const BlogContentRenderer = ({ contentHtml }) => {
    // ✅ ফিক্স ১: main-content রেন্ডার করার জন্য
    if (!contentHtml) {
        return <p className="text-xl text-center p-8 text-red-500 dark:text-red-400">Main content not available (articleContent field is empty).</p>;
    }
    
    return (
        <div className="prose dark:prose-invert max-w-none space-y-4">
            <div 
                // ডেটা রেন্ডার করার জন্য Next.js এর একটি সিকিউর মেথড
                dangerouslySetInnerHTML={{ __html: contentHtml }} 
                className="blog-content-html" // কাস্টম স্টাইলিং এর জন্য ক্লাস
            />
        </div>
    );
};

// --- Utility: FAQ Section Component (Mocked for completeness) ---
const FAQSection = ({ faqs }) => {
    if (!faqs || faqs.length === 0) return null;
    return (
        <section className="mt-12">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">প্রায়শই জিজ্ঞাসিত প্রশ্নাবলী (FAQ)</h2>
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div key={index} className="border p-4 rounded-lg dark:border-gray-700">
                        <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{faq.question}</h3>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">{faq.answer}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};


// --- Main Client Component: Single Blog Page UI ---
const SingleBlogPage = ({ blogData }) => {
    
    // ডেটা ডিস্ট্রাকচার করা
    const {
        title,
        expertSummary, // 3. Summary
        author, // ✅ ফিক্স ২: Author Name
        publishedDate, // 5. Date
        readTime, // 4. Read Time
        coverPhotoUrl, // 1. Cover Photo
        coverPhotoAlt,
        articleContent, // ✅ ফিক্স ১: Main Content (ডাটাবেসে এই নামে আছে)
        tocEntries, // 7. TOC
        usefulGuideLinks, // 8. Useful Guide
        faqEntries, // 9. FAQ
        suggestedContents, // ✅ ফিক্স ৩: Suggested Articles (সার্ভার থেকে ফেচ করা ডেটা)
        loves, // 6. User Interaction
        comments,
        shares,
        // ... অন্যান্য সব ডেটা
    } = blogData || {};


    const [isLoved, setIsLoved] = useState(false);
    const [showShareMenu, setShowShareMenu] = useState(false);
    const [loveCount, setLoveCount] = useState(loves || 0);

    // DUMMY Styling (Tailwind utility classes)
    const textPrimary = "text-gray-900 dark:text-white";
    const textSecondary = "text-gray-600 dark:text-gray-400";
    const borderStyle = "border-gray-200 dark:border-gray-700";
    const bgSecondary = "bg-gray-50 dark:bg-gray-800";
    const linkHover = "hover:text-indigo-600 dark:hover:text-indigo-400";
    const date = publishedDate ? new Date(publishedDate).toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A';


    return (
        <div className="min-h-screen pt-12 pb-24 bg-white dark:bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* --- 1. Header & Cover Photo --- */}
                <header className="mb-10 text-center">
                    <h1 className={`text-4xl md:text-5xl font-extrabold mb-4 ${textPrimary}`}>{title || 'Untitled Blog Post'}</h1>
                    <p className={`text-xl font-medium mb-6 ${textSecondary}`}>{expertSummary}</p>
                    
                    <div className="flex justify-center items-center space-x-4 mb-8 text-sm font-medium">
                        <span className={`flex items-center space-x-1 ${textSecondary}`}>
                            <User className="w-4 h-4" />
                            {/* ✅ ফিক্স ২: Author Name */}
                            <span>{author || "Unknown"}</span> 
                        </span>
                        <span className={`flex items-center space-x-1 ${textSecondary}`}>
                            <Clock className="w-4 h-4" />
                            <span>{readTime || 5} মিনিট পঠন</span>
                        </span>
                        <span className={`flex items-center space-x-1 ${textSecondary}`}>
                            <Calendar className="w-4 h-4" />
                            <span>{date}</span>
                        </span>
                    </div>

                    {coverPhotoUrl && (
                        <img 
                            src={coverPhotoUrl} 
                            alt={coverPhotoAlt || title} 
                            className="w-full max-h-96 object-cover rounded-xl shadow-lg mx-auto"
                        />
                    )}
                </header>

                <div className="flex flex-col lg:flex-row gap-12">
                    
                    {/* --- Main Content Column --- */}
                    <main className="lg:w-8/12">
                        {/* ✅ ফিক্স ১: Main Content */}
                        <BlogContentRenderer contentHtml={articleContent} />
                        
                        {/* --- User Interaction (Love, Share) --- */}
                        <div className="flex items-center justify-start mt-8 space-x-6 border-t pt-4 ${borderStyle}">
                            {/* Love */}
                            <button 
                                onClick={() => { setIsLoved(!isLoved); setLoveCount(prev => prev + (isLoved ? -1 : 1)); }}
                                className="flex items-center text-red-500 hover:text-red-600 transition-colors disabled:opacity-50"
                            >
                                <Heart className={`w-6 h-6 ${isLoved ? 'fill-red-500' : ''}`} />
                                <span className="ml-2 font-semibold">{loveCount}</span>
                            </button>
                            
                            {/* Share */}
                            <button 
                                onClick={() => setShowShareMenu(!showShareMenu)} 
                                className="flex items-center ${textSecondary} hover:text-indigo-600 transition-colors relative"
                            >
                                <Share2 className="w-6 h-6" />
                                <span className="ml-2 font-semibold">{shares || 0}</span>
                            </button>
                            {/* Comment Count Placeholder */}
                            <div className={`flex items-center ${textSecondary}`}>
                                <MessageSquare className="w-6 h-6" />
                                <span className="ml-2 font-semibold">{comments || 0}</span>
                            </div>
                        </div>

                        {/* --- FAQ Section --- */}
                        <FAQSection faqs={faqEntries} />
                        
                        {/* --- Comment Form Placeholder --- */}
                        <div className="mt-12 p-8 border rounded-xl ${borderStyle} ${bgSecondary}">
                            <h3 className={`text-xl font-bold mb-4 ${textPrimary}`}>আপনার মন্তব্য জানান</h3>
                            <textarea rows="4" className="w-full p-3 border rounded-lg focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white" placeholder="আপনার মন্তব্য লিখুন..."></textarea>
                            <button className="mt-3 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors">পোস্ট করুন</button>
                        </div>
                    </main>

                    {/* --- Sidebar (Guides) Column --- */}
                    <aside className="lg:w-4/12 space-y-8">
                        
                        {/* --- 8. Useful Guides/Links --- */}
                        {usefulGuideLinks && usefulGuideLinks.length > 0 && (
                            <div className={`p-6 rounded-xl border ${borderStyle} ${bgSecondary}`}>
                                <h3 className={`text-xl font-bold mb-4 border-b pb-2 ${textPrimary} ${borderStyle}`}>দরকারী নির্দেশিকা</h3>
                                <ul className="space-y-3">
                                    {usefulGuideLinks.map((guide, index) => (
                                        <li key={index}>
                                            <a href={guide.url} target="_blank" rel="noopener noreferrer" className={`flex justify-between items-center font-medium ${textPrimary} ${linkHover}`}>
                                                {guide.text}
                                                <ExternalLink className="w-4 h-4" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                    </aside>
                </div>
                
                {/* ✅ ফিক্স ৩: Suggested Articles (Full Width) */}
                <SuggestedArticles suggestions={suggestedContents} />

            </div>
        </div>
    );
};

export default SingleBlogPage;