"use client";
import React, { useState } from "react";
import { Calendar, ChevronRight, Clock, ExternalLink, Heart, MessageSquare, Share2, User } from "lucide-react";

// --- Utility: Content Renderer Component (Assumes JSON Array structure) ---
const BlogContentRenderer = ({ contentJson }) => {
    if (!contentJson || contentJson.length === 0) {
        return <p className="text-xl text-red-500 dark:text-red-400">Content not available.</p>;
    }
    
    // 💡 যেহেতু আপনি একটি Rich Text Editor (RTE) ব্যবহার করছেন, 
    // সবচেয়ে সহজ সমাধান হলো raw HTML রেন্ডার করা (যদি API raw HTML পাঠায়)
    // তবে যদি API JSON Array পাঠায় (যেমন আমার মক ডেটা), তবে নিচের লজিক কাজ করবে:

    // 💡 ধরে নেওয়া হলো mainContentJson একটি raw HTML string
    // যদি আপনার API থেকে raw HTML আসে, এটি ব্যবহার করুন। 
    // এটি সবচেয়ে নির্ভরযোগ্য পদ্ধতি যদি আপনার RTE HTML আউটপুট করে।
    return (
        <div className="prose dark:prose-invert max-w-none space-y-4">
            <div 
                dangerouslySetInnerHTML={{ __html: contentJson }} 
                className="content-html" // কাস্টম স্টাইলিং এর জন্য ক্লাস
            />
        </div>
    );
    
    /* // যদি আপনার API JSON Array স্ট্রাকচার পাঠায়, তবে নিচের কোড ব্যবহার করুন
    return (
        <div className="prose dark:prose-invert max-w-none space-y-4">
            {contentJson.map((block, index) => {
                // এটি শুধু উদাহরণ, আপনার RTE এর JSON স্ট্রাকচার অনুযায়ী পরিবর্তন করুন
                switch (block.type) {
                    case 'paragraph':
                        return <p key={index} className="text-lg leading-relaxed">{block.text}</p>;
                    case 'heading':
                        const HeadingTag = `h${block.level}`;
                        return <HeadingTag key={index} className={`font-bold mt-8 mb-4 ${block.level === 2 ? 'text-3xl' : 'text-2xl'}`}>{block.text}</HeadingTag>;
                    case 'list':
                        return (
                            <ul key={index} className="list-disc list-inside ml-6 space-y-2 text-lg">
                                {block.items.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                        );
                    default:
                        return null;
                }
            })}
        </div>
    ); 
    */
};

// --- Main Client Component: Single Blog Page UI ---
const SingleBlogPage = ({ blogData }) => {
    
    // রিয়েল ডেটা থেকে স্টেট ইনিশিয়ালাইজ করা
    const [isLoved, setIsLoved] = useState(false); // এটি ইউজার/সেশন অনুযায়ী ঠিক করতে হবে
    const [showShareMenu, setShowShareMenu] = useState(false);
    const [loveCount, setLoveCount] = useState(blogData.loves || 0);

    const toggleLove = () => {
        setIsLoved(prev => !prev);
        setLoveCount(prev => prev + (isLoved ? -1 : 1));
        // 💡 এখানে API কল করে `loves` কাউন্ট আপডেট করার লজিক লিখতে হবে
    };

    const shareOptions = [
        { name: 'Facebook', icon: 'FB', url: `https://www.facebook.com/sharer/sharer.php?u=${typeof window !== 'undefined' ? window.location.href : ''}` },
        { name: 'Twitter', icon: 'X', url: `https://twitter.com/intent/tweet?url=${typeof window !== 'undefined' ? window.location.href : ''}` },
        { name: 'LinkedIn', icon: 'IN', url: `https://www.linkedin.com/shareArticle?url=${typeof window !== 'undefined' ? window.location.href : ''}` },
    ];
    
    // Date Format Helper
    const formatDate = (dateString) => {
        if (!dateString) return "No date";
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    // Tailwind Classes for Dark/Light Theme
    const bgPrimary = "bg-white dark:bg-gray-900";
    const bgSecondary = "bg-gray-50 dark:bg-gray-800";
    const textPrimary = "text-gray-900 dark:text-gray-100";
    const textSecondary = "text-gray-600 dark:text-gray-400";
    const borderStyle = "border-gray-200 dark:border-gray-700";
    const linkHover = "hover:text-red-500 dark:hover:text-red-400";
    const lovedIcon = isLoved ? "fill-red-500 text-red-500" : "text-gray-400 dark:text-gray-500";
    
    // ডেটা ম্যাপিং
    const { 
        title, 
        expertSummary, 
        authorName, 
        publishedDate, 
        readTime, 
        coverPhotoUrl, 
        mainContentJson, 
        comments, 
        faqEntries, 
        tocEntries, 
        usefulGuideLinks,
        suggestedResources, // এটি শুধু permalink/ID, তাই মক ডেটা ব্যবহার করা হলো
    } = blogData;


    // --- Embedded Components (Design Maintainence) ---
    const SuggestedArticles = ({ suggestedResources }) => {
        // 💡 যেহেতু API শুধু ID/Permalink দিচ্ছে, আমরা সিম্পল মক বা ফলব্যাক স্ট্রাকচার ব্যবহার করব।
        // প্রোডাকশনে, আপনাকে Suggested Resources এর ডেটাও ফেচ করতে হবে।
        const mockSuggested = [
             { title: "Building an E-commerce UI with React", summary: "A step-by-step guide...", link: "#" },
             { title: "State Management using Zustand", summary: "Simplified global state...", link: "#" },
             // ...
        ];

        return (
            <div className="mt-20">
                <h2 className={`text-3xl font-bold mb-8 ${textPrimary}`}>Suggested Reading</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {mockSuggested.slice(0, 3).map((article, index) => (
                        <div key={index} className={`p-6 rounded-xl shadow-md transition-shadow duration-300 hover:shadow-lg ${bgSecondary} border ${borderStyle}`}>
                            <a href={article.link} className="block">
                                <h4 className={`text-xl font-bold mb-2 ${textPrimary} ${linkHover}`}>{article.title}</h4>
                                <p className={`text-sm ${textSecondary} mb-4`}>{article.summary}</p>
                                <span className="text-sm text-red-500 font-medium flex items-center">
                                    Read More <ChevronRight className="w-4 h-4 ml-1" />
                                </span>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    
    // --- Render Start ---
    return (
        <div className={`min-h-screen ${bgPrimary}`}>
            
            {/* --- Cover Photo Area --- */}
            <div className="relative w-full h-[50vh] overflow-hidden">
                <img
                    src={coverPhotoUrl || 'https://placehold.co/1200x600/1e40af/ffffff?text=Cover+Photo+Missing'}
                    alt={title}
                    className="w-full h-full object-cover brightness-75"
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="max-w-4xl mx-auto">
                    
                    {/* --- Title & Summary --- */}
                    <header className="mb-8 pt-4">
                        <h1 className={`text-4xl md:text-5xl font-extrabold mb-4 ${textPrimary}`}>
                            {title}
                        </h1>
                        <p className={`text-xl font-medium mb-6 ${textSecondary}`}>
                            {expertSummary || "No expert summary available for this blog post."}
                        </p>
                        
                        {/* --- Author & Info Bar --- */}
                        <div className={`flex flex-wrap items-center space-x-4 pb-4 border-b ${borderStyle}`}>
                            <div className="flex items-center space-x-2">
                                <User className={`w-5 h-5 ${textSecondary}`} />
                                <span className={`font-medium ${textPrimary}`}>{authorName || "Unknown Author"}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Clock className={`w-5 h-5 ${textSecondary}`} />
                                <span className={textSecondary}>{readTime || '5 min read'}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Calendar className={`w-5 h-5 ${textSecondary}`} />
                                <span className={textSecondary}>{formatDate(publishedDate)}</span>
                            </div>
                        </div>
                    </header>

                </div>

                {/* --- Main Content and Sidebar (Grid Layout) --- */}
                <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12 mt-8">
                    
                    {/* --- Main Content Area (Left) --- */}
                    <main className="lg:order-1 order-2">
                        
                        {/* --- Content Renderer --- */}
                        {/* ✅ mainContentJson পাস করা হলো */}
                        <BlogContentRenderer contentJson={mainContentJson} />
                        
                        {/* --- Interaction Bar: Love & Share --- */}
                        <div className={`flex items-center justify-between mt-12 pt-6 border-t ${borderStyle}`}>
                            <div className="flex items-center space-x-6">
                                {/* Love Button */}
                                <button 
                                    onClick={toggleLove}
                                    className={`flex items-center space-x-2 p-2 rounded-full transition-colors duration-300 ${bgSecondary} ${linkHover}`}
                                    aria-label="Love this article"
                                >
                                    <Heart className={`w-6 h-6 ${lovedIcon} transition-all duration-300`} />
                                    <span className={`font-semibold ${textPrimary}`}>{loveCount}</span>
                                </button>
                                
                                {/* Share Button & Menu */}
                                <div className="relative">
                                    <button
                                        onClick={() => setShowShareMenu(prev => !prev)}
                                        className={`flex items-center space-x-2 p-2 rounded-full transition-colors duration-300 ${bgSecondary} ${linkHover}`}
                                        aria-label="Share this article"
                                    >
                                        <Share2 className={`w-6 h-6 ${textSecondary}`} />
                                    </button>
                                    
                                    {/* Share Menu */}
                                    {showShareMenu && (
                                        <div className={`absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 p-2 rounded-lg shadow-xl dark:shadow-2xl dark:shadow-gray-800 ${bgSecondary} z-20 w-40 border ${borderStyle}`}>
                                            {shareOptions.map(option => (
                                                <a 
                                                    key={option.name}
                                                    href={option.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`flex items-center space-x-2 p-2 rounded-md w-full text-sm ${textPrimary} ${linkHover}`}
                                                >
                                                    <span className="font-bold">{option.icon}</span> 
                                                    <span>Share on {option.name}</span>
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* --- FAQ Section --- */}
                        {faqEntries && faqEntries.length > 0 && (
                            <div className="mt-12">
                                <h2 className={`text-3xl font-bold mb-6 ${textPrimary}`}>Frequently Asked Questions (FAQ)</h2>
                                <div className={`space-y-4 border-t border-b ${borderStyle} py-4`}>
                                    {faqEntries.map((faq, index) => (
                                        <details key={index} className={`group p-4 rounded-lg cursor-pointer transition-colors duration-300 ${bgSecondary}`}>
                                            <summary className={`flex justify-between items-center font-semibold ${textPrimary} list-none`}>
                                                <span>{faq.question}</span>
                                                <ChevronRight className={`w-5 h-5 transition-transform duration-300 group-open:rotate-90 ${textSecondary}`} />
                                            </summary>
                                            <p className={`mt-3 pl-4 ${textSecondary}`}>{faq.answer}</p>
                                        </details>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* --- Comments Form --- */}
                        <div className="mt-12 p-6 rounded-xl shadow-lg dark:shadow-2xl dark:shadow-gray-800 border-t-4 border-red-500">
                            <h2 className={`text-3xl font-bold mb-6 ${textPrimary}`}>Join the Discussion</h2>
                            <form className="space-y-4">
                                <textarea
                                    className={`w-full p-3 border rounded-lg focus:ring-red-500 focus:border-red-500 ${bgSecondary} ${textPrimary} ${borderStyle}`}
                                    rows="5"
                                    placeholder="Write your comment here..."
                                    required
                                />
                                <input
                                    type="text"
                                    className={`w-full p-3 border rounded-lg focus:ring-red-500 focus:border-red-500 ${bgSecondary} ${textPrimary} ${borderStyle}`}
                                    placeholder="Your Name"
                                    required
                                />
                                <div className="flex justify-between items-center">
                                    <button
                                        type="submit"
                                        className="px-6 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 transition-colors"
                                    >
                                        Post Comment
                                    </button>
                                    <div className="flex items-center space-x-2">
                                        <MessageSquare className={`w-5 h-5 ${textSecondary}`} />
                                        <span className={textSecondary}>{comments || 0} Comments</span>
                                    </div>
                                </div>
                            </form>
                        </div>
                        
                    </main>

                    {/* --- Sidebar (Right) --- */}
                    <aside className="lg:order-2 order-1 sticky top-8 h-fit space-y-8">
                        
                        {/* --- Table of Contents (TOC) --- */}
                        {tocEntries && tocEntries.length > 0 && (
                            <div className={`p-6 rounded-xl border ${borderStyle} ${bgSecondary}`}>
                                <h3 className={`text-xl font-bold mb-4 border-b pb-2 ${textPrimary} ${borderStyle}`}>Table of Contents</h3>
                                <ul className="space-y-2">
                                    {tocEntries.map((item, index) => (
                                        <li key={index}>
                                            <a href={`#${item.id}`} className={`flex items-center text-sm ${textSecondary} ${linkHover}`}>
                                                <ChevronRight className="w-4 h-4 mr-1" />
                                                {item.text}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* --- Useful Guides/Links --- */}
                        {usefulGuideLinks && usefulGuideLinks.length > 0 && (
                            <div className={`p-6 rounded-xl border ${borderStyle} ${bgSecondary}`}>
                                <h3 className={`text-xl font-bold mb-4 border-b pb-2 ${textPrimary} ${borderStyle}`}>Useful Guides</h3>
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
                
                {/* --- Suggested Articles (Full Width) --- */}
                {/* 💡 এই ডেটা ফেচিং জটিল, তাই ডিজাইনটি শুধু দেখানো হলো */}
                <SuggestedArticles suggestedResources={suggestedResources} />

            </div>
        </div>
    );
};

export default SingleBlogPage;