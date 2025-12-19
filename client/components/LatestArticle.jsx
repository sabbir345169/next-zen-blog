"use client";
import { ArrowRight, Calendar, Clock, Loader2, User } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

// LatestArticle.jsx (Design copied from LatestBlog.jsx with API fetching)

// API URL
const LATEST_ARTICLE_API = 'http://localhost:5000/api/article/latest'; 

// Date formatting helper
const formatDate = (dateString) => {
    if (!dateString) return 'Unknown Date';
    try {
        // Updated formatting to match LatestBlog's formatDate: "day: 'numeric', month: 'short', year: 'numeric'"
        return new Date(dateString).toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    } catch (e) {
        return 'Invalid Date';
    }
};

// =========================================================================
// Helper Component: ArticleCard (Styled to be 100% same as LatestBlog's ArticleCard)
// =========================================================================
// isLarge, isMedium, isSmall props are used to select the correct style configuration
const ArticleCard = ({ article, isLarge = false, isMedium = false, isSmall = !isLarge && !isMedium }) => {
    if (!article) return null; 
    
    // 🔥 সংশোধন: ArticleCardHorizontal.jsx-এর মতো করে URL তৈরি করা হলো
    // Category Slug না থাকলে 'uncategorized' ব্যবহার করা হবে
    const categorySlug = article.category?.slug || 'uncategorized';
    const linkUrl = `/article/${categorySlug}/${article.permalink}`; 

    // --- Conditional Class Logic (Copied from LatestBlog.jsx and MODIFIED for fixed image width and height) ---
    const baseClasses = "bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group";

    let imageClasses = "";
    let contentClasses = "p-4 flex flex-col justify-between";
    let titleClasses = "text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-red-500 dark:group-hover:text-teal-400 transition-colors line-clamp-2";
    let summaryClasses = "text-gray-600 dark:text-gray-400 text-sm line-clamp-3 mb-4";
    let showSummary = true; 

    if (isLarge) {
        // 1. বাম পাশের বিশাল কার্ড (Featured) - NO CHANGE
        imageClasses = "relative h-64 sm:h-80 overflow-hidden";
        contentClasses = "p-6 flex flex-col justify-between h-auto";
        titleClasses = "text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-3 group-hover:text-red-500 dark:group-hover:text-teal-400 line-clamp-2";
        summaryClasses = "text-lg text-gray-700 dark:text-gray-300 line-clamp-4 mb-6";
    } 
    else if (isMedium) { 
        // 2. ডান পাশের মাঝখানের উল্লম্ব কার্ড - MODIFIED: Increased height, Fixed image width (w-40)
        // Note: isMedium card has the vertical layout (image on left) in the LatestBlog component.
        imageClasses = "relative w-40 h-full overflow-hidden flex-shrink-0"; // Fixed width for image (w-40)
        contentClasses = "p-4 flex-grow";
        titleClasses = "text-xl font-bold line-clamp-2";
        summaryClasses = "text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-3";
    } 
    else if (isSmall) {
        // 3. ডান পাশের ছোট আনুভূমিক কার্ড (উপরের ও নিচেরটি) - MODIFIED: Decreased height, Fixed image width (w-40)
        imageClasses = "relative w-40 h-full overflow-hidden flex-shrink-0"; // Fixed width for image (w-40)
        contentClasses = "p-3 flex-grow";
        titleClasses = "text-lg font-bold line-clamp-2";
        summaryClasses = "hidden"; 
        showSummary = false;
    }

    // Determine the height class for the card based on type
    let cardHeightClass = '';
    if (isLarge) {
        cardHeightClass = 'h-full';
    } else if (isMedium) {
        // Increased height for mid card (Example: min-h-[220px])
        cardHeightClass = 'flex flex-row h-full min-h-[200px]'; 
    } else if (isSmall) {
        // Decreased height for small card (Example: min-h-[120px])
        cardHeightClass = 'flex flex-row h-full min-h-[120px]'; 
    }


    return (
        <a 
            href={linkUrl}
            className={`
                ${baseClasses} 
                ${cardHeightClass}
            `}
        >
            {/* Image Section */}
            <div className={imageClasses}>
                <img
                    src={article.coverPhotoUrl}
                    alt={article.coverPhotoAlt || article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                />
            </div>

            {/* Content Section */}
            <div className={contentClasses}>
                <div className="flex-grow">
                    {/* Title */}
                    <h3 className={titleClasses}>
                        {article.title}
                    </h3>
                    
                    {/* Summary (Only for large/mid vertical card) */}
                    {showSummary && (
                        <p className={summaryClasses}>
                            {article.expertSummary}
                        </p>
                    )}
                </div>

                {/* Footer Meta & Button (Styled to match LatestBlog's Meta) */}
                <div className="flex flex-col">
                    {/* Meta Data */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-2">
                        <div className="flex items-center mb-1 sm:mb-0">
                            <User className="w-3 h-3 mr-1" />
                            <span>By {article.author || 'Admin'}</span>
                        </div>
                        <div className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            <span>{formatDate(article.publishedDate || article.createdAt)}</span>
                        </div>
                    </div>
                    
                    {/* Read Button/Link */}
                    <div className="mt-auto">
                        <span 
                            className="text-red-500 dark:text-teal-400 font-semibold text-sm hover:underline flex items-center transition"
                        >
                            Read Article <ArrowRight className="w-4 h-4 ml-1" />
                        </span>
                    </div>
                </div>
            </div>
        </a>
    );
};

// =========================================================================
// Main Component: LatestArticles (Rendering logic updated to match LatestBlog's grid)
// =========================================================================
export default function LatestArticles() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchLatestArticles = useCallback(async () => {
        setLoading(true);
        setError(null);
        setArticles([]);

        try {
            // Fetching up to 4 articles
            const res = await fetch(LATEST_ARTICLE_API + '?limit=4'); 
            
            if (!res.ok) {
                throw new Error(`Failed to fetch articles with status: ${res.status}`);
            }
            
            const result = await res.json();

            // 🔥 সংশোধন: result.data-এর মধ্যে category object-টি populated হয়ে আসছে ধরে নেওয়া হলো
            if (result.success && Array.isArray(result.data)) {
                setArticles(result.data);
            } else {
                 throw new Error(result.message || "No latest articles found.");
            }
            
        } catch (err) {
            console.error("Error fetching latest articles:", err);
            setError(`Could not load latest articles. Please check the API URL and server logs. Error: ${err.message}`);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchLatestArticles();
    }, [fetchLatestArticles]);

    // Separate articles for featured (first), and smaller list (next three)
    const featuredArticle = articles[0]; 
    const smallerArticles = articles.slice(1, 4); 

    // --- State Handlers (Loading/Error/Empty) ---
    if (loading) {
        // Copied loading state from LatestBlog's structure
        return (
             <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 dark:bg-gray-900 flex justify-center items-center h-96">
                <Loader2 className="w-6 h-6 animate-spin text-red-500 dark:text-teal-400" />
                <span className="ml-3 text-lg dark:text-gray-300">Loading Latest Articles...</span>
            </section>
        );
    }
    
    if (error || (!featuredArticle && smallerArticles.length === 0)) {
        // Combined error/empty state for simplicity, matching LatestBlog's output intention
        return (
            <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 dark:bg-gray-900 text-center">
                <h2 className="text-3xl font-bold dark:text-gray-100 text-gray-900 mb-6">Latest Articles</h2>
                <div className="text-gray-500 dark:text-gray-400">
                    {error || "Currently, no articles are marked as 'Latest' or 'Published'."}
                </div>
            </section>
        );
    }


    // Success Rendering (Copied from LatestBlog.jsx)
    // Note: The structure is retained to match LatestBlog, ensuring the layout is similar.
    return (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 dark:bg-gray-900 transition-colors duration-500">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-bold dark:text-gray-100 text-gray-900">Latest Articles</h2>
                {/* Note: LatestBlog did not have the 'See all' button, but I'm including it back from the original LatestArticle for functionality */}
                <a href="/all-articles" 
                    className="text-red-500 dark:text-teal-400 font-semibold text-sm py-2 px-4 rounded-full border border-red-500 dark:border-teal-400 hover:bg-red-500 hover:text-white dark:hover:bg-teal-400 dark:hover:text-gray-900 transition duration-300">
                    See all Articles
                </a>
            </div>

            {/* Grid Layout (1 large + up to 3 smaller cards) - Copied from LatestBlog's grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 1. বাম পাশের বড় ফিচারড আর্টিকেল */}
                <div className="lg:col-span-1">
                    {featuredArticle && <ArticleCard article={featuredArticle} isLarge={true} />}
                </div>

                {/* 2. ডান পাশের আর্টিকেলগুলো */}
                {/* The 'space-y-6 flex flex-col justify-between' container helps to distribute the vertical space */}
                <div className="lg:col-span-1 space-y-6 flex flex-col justify-between">
                    {/* small (top) */}
                    {smallerArticles[0] && (<ArticleCard article={smallerArticles[0]} isSmall={true} />)}
                    {/* medium (middle) - This will be the tallest card in the column */}
                    {smallerArticles[1] && (<ArticleCard article={smallerArticles[1]} isMedium={true} />)}
                    {/* small (bottom) */}
                    {smallerArticles[2] && (<ArticleCard article={smallerArticles[2]} isSmall={true} />)}
                </div>
            </div>
        </section>
    );
}