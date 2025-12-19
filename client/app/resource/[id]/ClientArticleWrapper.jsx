"use client";
import React, { useState } from "react";

// Share Option ডেটা
const shareOptions = [
    { name: "Facebook", icon: "fb", color: "bg-blue-700", url: (title, url) => `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${title}` },
    { name: "Twitter", icon: "tw", color: "bg-sky-500", url: (title, url) => `https://twitter.com/intent/tweet?text=${title}&url=${url}` },
    { name: "LinkedIn", icon: "li", color: "bg-blue-800", url: (title, url) => `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}` },
    { name: "Instagram (Copy)", icon: "ig", color: "bg-pink-600", url: (title, url) => url },
];

// Helper function to handle link clicks (replaces next/link)
const CustomLink = ({ href, children, className }) => (
    <a href={href} className={className}>{children}</a>
);

// Helper component for Image (replaces next/image)
const CustomImage = ({ src, alt, className, sizes }) => (
    <img src={src} alt={alt} className={className} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
);


const ClientArticleWrapper = ({ 
    mainArticle = {}, 
    tocItems = [], 
    usefulGuides = [], // Default Empty Array for safety
    suggestedArticles = [] // Default Empty Array for safety
}) => {
    
    // State for user interaction
    const [loveCount, setLoveCount] = useState(250); // ডেমো লাভ সংখ্যা
    const [isLoved, setIsLoved] = useState(false);
    const [shareCount, setShareCount] = useState(65); // ডেমো শেয়ার সংখ্যা
    const [showShareOptions, setShowShareOptions] = useState(false);
    const [commentText, setCommentText] = useState('');
    const [comments, setComments] = useState([
        { id: 1, user: 'Deepak Sen', text: 'Great analysis of the marketing funnel. Very helpful!', date: '5 hours ago' },
    ]);

    const handleLove = () => {
        setIsLoved(!isLoved);
        setLoveCount(prev => prev + (isLoved ? -1 : 1));
    };

    const handleShare = (shareLink, platformName) => {
        const articleTitle = encodeURIComponent(mainArticle.title || 'Article');
        const articleUrl = encodeURIComponent(`http://localhost:3000/article/${mainArticle.id || 1}`);
        
        const finalUrl = shareLink(articleTitle, articleUrl);

        if (platformName === "Instagram (Copy)") {
            // Using document.execCommand('copy') for better iframe compatibility 
            const tempInput = document.createElement("input");
            tempInput.value = finalUrl;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            
            // Console log instead of alert for compliance
            console.log("Article link copied to clipboard: ", finalUrl); 
        } else {
            window.open(finalUrl, '_blank', 'width=600,height=400');
        }

        setShareCount(prev => prev + 1);
        setShowShareOptions(false);
    };
    
    const handleCommentSubmit = (e) => {
        e.preventDefault();
        if (commentText.trim()) {
            setComments([
                { id: Date.now(), user: 'You', text: commentText.trim(), date: 'Just now' },
                ...comments,
            ]);
            setCommentText('');
        }
    };

    // Component to render the Useful Guides section
    const UsefulGuidesSection = ({ guides, visibilityClass }) => (
        <div className={visibilityClass}>
            <div className="border border-gray-300 dark:border-gray-800 rounded-xl p-6 bg-white dark:bg-gray-900 shadow-xl">
                <h2 className="text-xl font-bold mb-4 text-black dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">USEFUL GUIDES</h2>
                <ul className="space-y-3">
                    {guides.map((guide) => (
                        <li key={guide.id}>
                            <CustomLink href={guide.link} className="flex items-center text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors text-sm group">
                                <span className="mr-2 text-cyan-600 dark:text-cyan-400 text-lg font-bold">→</span>
                                <span className="group-hover:underline">{guide.title}</span>
                            </CustomLink>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );


    return (
        <>
            {/* Main Content Area */}
            <div className="flex flex-col lg:flex-row gap-10">
                
                {/* Left Column: Article Content (Takes full width on mobile) */}
                <main className="lg:w-3/4">
                    <header className="mb-8">
                        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-black dark:text-cyan-400 mb-4">
                            {mainArticle.title}
                        </h1>
                        <div className="text-gray-500 dark:text-gray-400 text-sm md:text-base">
                            By <span className="font-medium text-black dark:text-white">{mainArticle.author}</span> | {mainArticle.date} | {mainArticle.readingTime}
                        </div>
                    </header>

                    {/* Hero Image / Banner */}
                    <div className="relative w-full h-60 md:h-80 mb-10 rounded-lg overflow-hidden shadow-xl">
                        <CustomImage
                            src={mainArticle.heroImage || "https://placehold.co/800x400/0E7490/ffffff?text=Article+Hero"}
                            alt={mainArticle.title}
                            className="object-cover absolute inset-0"
                            sizes="(max-width: 1024px) 100vw, 800px"
                        />
                    </div>

                    {/* Table of Contents (TOC) - Mobile View: visible only below lg */}
                    <div className="lg:hidden mb-10 border border-gray-300 dark:border-gray-800 rounded-lg p-5 bg-gray-50 dark:bg-gray-900 shadow-md">
                        <h2 className="text-xl font-bold mb-3 text-purple-600 dark:text-purple-400">Table Of Contents</h2>
                        <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
                            {tocItems.map((item, index) => (
                                <li key={index} className="text-sm">
                                    <CustomLink href={`#section-${index + 1}`} className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                                        {item}
                                    </CustomLink>
                                </li>
                            ))}
                        </ol>
                    </div>

                    {/* Article Content (Prose Style) */}
                    <article className="prose prose-lg dark:prose-invert max-w-none text-black dark:text-gray-200">
                        <div dangerouslySetInnerHTML={{ __html: mainArticle.content }} />
                    </article>
                    
                    {/* --- User Interaction Section --- */}
                    <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
                        <h2 className="text-3xl font-extrabold mb-6 text-black dark:text-white">What do you think?</h2>
                        
                        {/* Love & Share Buttons */}
                        <div className="flex flex-wrap items-center space-x-4 mb-10">
                            {/* Love Button (Code for this is fine) */}
                            <button
                                onClick={handleLove}
                                className={`flex items-center px-5 py-2 rounded-full transition-all duration-300 transform text-lg font-bold
                                    ${isLoved ? 'bg-red-600 text-white shadow-lg shadow-red-500/50 scale-105' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 hover:scale-[1.02]'}`}
                            >
                                <span className="text-2xl mr-2">{isLoved ? '❤️' : '🤍'}</span>
                                <span className="hidden sm:inline">{loveCount} {isLoved ? 'Loved It!' : 'Love This'}</span>
                                <span className="sm:hidden">{loveCount}</span>
                            </button>

                            {/* Share Button with Dropdown (Code for this is fine) */}
                            <div className="relative">
                                {/* ... Share Button code is fine ... */}
                                <button
                                    onClick={() => setShowShareOptions(!showShareOptions)}
                                    className="flex items-center px-5 py-2 rounded-full transition-all duration-300 transform bg-cyan-100 dark:bg-cyan-900 text-cyan-700 dark:text-cyan-300 font-bold text-lg hover:bg-cyan-200 dark:hover:bg-cyan-800 hover:scale-[1.02]"
                                >
                                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.314l4.94 2.47a3 3 0 10.835-1.668L10.824 10l3.008-1.504A3 3 0 0015 8z"></path></svg>
                                    <span className="hidden sm:inline">Share ({shareCount})</span>
                                    <span className="sm:hidden">{shareCount} Shares</span>
                                </button>

                                {/* Share Dropdown Options */}
                                {showShareOptions && (
                                    <div className="absolute top-full mt-2 right-0 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl z-10 border border-gray-200 dark:border-gray-700 origin-top-right transition-all duration-300 scale-100">
                                        {shareOptions.map((option) => (
                                            <button
                                                key={option.name}
                                                onClick={() => handleShare(option.url, option.name)}
                                                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition duration-150 last:rounded-b-lg first:rounded-t-lg"
                                            >
                                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs mr-3 ${option.color}`}>
                                                    {option.icon.toUpperCase()}
                                                </div>
                                                {option.name}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>


                        {/* Comment Form (Code for this is fine) */}
                        <form onSubmit={handleCommentSubmit} className="mb-12 p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
                            <h3 className="text-xl font-semibold mb-3 text-black dark:text-white">Leave a Comment ({comments.length})</h3>
                            <textarea
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                placeholder="Share your thoughts and insights here..."
                                rows="4"
                                className="w-full p-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-4 focus:ring-purple-200 dark:focus:ring-purple-700/50 dark:bg-gray-800 dark:text-white mb-4 text-base"
                            ></textarea>
                            <button
                                type="submit"
                                className="px-8 py-3 bg-purple-600 text-white font-bold rounded-full hover:bg-purple-700 transition disabled:opacity-50"
                                disabled={!commentText.trim()}
                            >
                                Post Comment
                            </button>
                        </form>

                        {/* Comments List (Code for this is fine) */}
                        <div className="space-y-6">
                            {comments.map((comment) => (
                                <div key={comment.id} className="p-4 border border-gray-100 dark:border-gray-800 rounded-lg bg-white dark:bg-gray-900 shadow-sm">
                                    <p className="font-bold text-lg text-black dark:text-white">{comment.user}</p>
                                    <p className="text-base text-gray-700 dark:text-gray-300 mt-1">{comment.text}</p>
                                    <p className="text-xs text-gray-400 mt-2">{comment.date}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* --- USEFUL GUIDES SECTION FOR MOBILE/SMALL SCREENS ---
                        This block will show the content that was hidden in the sidebar on small devices.
                    */}
                    {usefulGuides.length > 0 && (
                        <div className="mt-12 lg:hidden">
                            <UsefulGuidesSection guides={usefulGuides} visibilityClass="" />
                        </div>
                    )}


                    {/* Suggested Articles Section (Code for this is fine) */}
                    <SuggestedArticles suggestedArticles={suggestedArticles} /> 
                </main>

                {/* --- Right Column: Sidebar (TOC & Useful Guides) ---
                    This column is explicitly hidden on small screens (hidden) and shown on large screens (lg:block).
                */}
                <aside className="lg:w-1/4 hidden lg:block">
                    <div className="sticky top-10">
                        {/* Table of Contents (TOC) - Desktop View (Code for this is fine) */}
                        <div className="border border-gray-300 dark:border-gray-800 rounded-xl p-6 mb-8 bg-gray-50 dark:bg-gray-900 shadow-xl">
                            <h2 className="text-xl font-bold mb-3 text-purple-600 dark:text-purple-400">Table Of Contents</h2>
                            <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
                                {tocItems.map((item, index) => (
                                    <li key={index} className="text-sm">
                                        <CustomLink href={`#section-${index + 1}`} className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                                            {item}
                                        </CustomLink>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        {/* Useful Guides Section - Desktop View */}
                        <UsefulGuidesSection guides={usefulGuides} visibilityClass="" />
                    </div>
                </aside>
            </div>
        </>
    );
};

export default ClientArticleWrapper;


// -----------------------------------------------------------
// Suggested Articles Component
// -----------------------------------------------------------

const SuggestedArticles = ({ suggestedArticles }) => {
    const articles = suggestedArticles;

    return (
        <div className="mt-20 pt-10 border-t border-gray-200 dark:border-gray-800">
            <h2 className="text-3xl font-extrabold mb-10 text-center text-black dark:text-white uppercase tracking-wider">Suggested Reads</h2>
            {/* FIX: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 - Small devices will now show 1 column. */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.map((article) => (
                    <SuggestedArticleCard key={article.id} article={article} />
                ))}
            </div>
        </div>
    );
};

const SuggestedArticleCard = ({ article }) => {
    return (
        // FIX: Replaced Link with CustomLink
        <CustomLink 
            href={`/article/${article.id}`} 
            className="flex flex-col p-3 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900 group transition-all duration-300 hover:shadow-xl dark:hover:shadow-cyan-500/20"
        >
            <div className="relative w-full h-44">
                {/* FIX: Replaced Image with CustomImage (standard <img>) */}
                <CustomImage
                    src={article.image || "https://placehold.co/300x200/cccccc/000000?text=Suggested"}
                    alt={article.title}
                    className="rounded-lg object-cover absolute inset-0"
                    sizes="(max-width: 768px) 100vw, 300px"
                />
            </div>
            <div className="mt-4 flex-grow text-center">
                <p className="text-xs font-semibold uppercase text-purple-600 dark:text-purple-400 mb-1">
                    Creator Strategy
                </p>
                <h3 className="font-bold text-lg text-black dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {article.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mt-1">
                    {article.desc}
                </p>
            </div>
        </CustomLink>
    );
};
