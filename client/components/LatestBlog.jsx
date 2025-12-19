"use client";
import { ArrowRight, Calendar, Loader2, User } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

// LatestBlog.jsx (Final Fix: URL Generation এবং Error Handling ঠিক করা হলো)

// API URL (http://localhost:5000/api/blog/latest)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';
const LATEST_BLOG_API_URL = `${API_BASE_URL}/blog/latest`;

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

// =========================================================================
// Helper Component: ArticleCard (LatestArticle.jsx এর সাথে মিল রেখে স্টাইল আপডেট করা হলো)
// =========================================================================
const ArticleCard = ({ blog, isLarge = false, isMedium = false, isSmall = !isLarge && !isMedium }) => {
    if (!blog) return null;
    
    // 🔥 URL FIX: blog.subcategory অবজেক্টের slug ফিল্ড ব্যবহার করা হলো
    const subCategorySlug = blog.subcategory?.slug || 'uncategorized'; 
    
    // Final URL format: /blog/[subcategoryslug]/[blogslug]
    const linkUrl = `/blog/${subCategorySlug}/${blog.permalink}`; 
    
    // --- Conditional Class Logic (LatestArticle.jsx থেকে কপি করা) ---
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
        // 2. ডান পাশের মাঝখানের উল্লম্ব কার্ড (Horizontal Layout - Image Left)
        imageClasses = "relative w-40 h-full overflow-hidden flex-shrink-0"; // Fixed width for image (w-40)
        contentClasses = "p-4 flex-grow";
        titleClasses = "text-xl font-bold line-clamp-2";
        summaryClasses = "text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-3";
    } 
    else if (isSmall) {
        // 3. ডান পাশের ছোট আনুভূমিক কার্ড (উপরের ও নিচেরটি) (Horizontal Layout - Image Left)
        imageClasses = "relative w-40 h-full overflow-hidden flex-shrink-0"; // Fixed width for image (w-40)
        contentClasses = "p-3 flex-grow";
        titleClasses = "text-lg font-bold line-clamp-2";
        summaryClasses = "hidden"; 
        showSummary = false;
    }

    // Determine the height/layout class for the card based on type
    let cardLayoutClass = '';
    if (isLarge) {
        cardLayoutClass = 'h-full';
    } else if (isMedium) {
        // Horizontal layout, increased height for mid card
        cardLayoutClass = 'flex flex-row h-full min-h-[200px]'; 
    } else if (isSmall) {
        // Horizontal layout, decreased height for small card
        cardLayoutClass = 'flex flex-row h-full min-h-[120px]'; 
    }


    return (
        <a 
            href={linkUrl} 
            className={`
                ${baseClasses} 
                ${cardLayoutClass}
            `}
        >
            {/* Image Section */}
            <div className={imageClasses}>
                <img
                    src={blog.coverPhotoUrl || 'placeholder.jpg'}
                    alt={blog.coverPhotoAlt || 'Blog cover photo'}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                />
            </div>
            
            {/* Content Section */}
            <div className={contentClasses}>
                <div className="flex-grow">
                    {/* Category (Reinstated from original LatestBlog) */}
                    <div className="flex items-center space-x-2 text-xs text-red-500 dark:text-teal-400 font-medium mb-1">
                        <span className="uppercase">{blog.subcategory?.name || 'Uncategorized'}</span>
                    </div>

                    {/* Title */}
                    <h3 className={titleClasses}>
                        {blog.title}
                    </h3>

                    {/* Summary (Only for large/mid vertical card) */}
                    {showSummary && (
                        <p className={summaryClasses}>
                            {blog.expertSummary}
                        </p>
                    )}
                </div>

                {/* Footer Meta & Button */}
                <div className="flex flex-col">
                    {/* Meta Data */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-2">
                        <div className="flex items-center mb-1 sm:mb-0">
                            <User className="w-3 h-3 mr-1" />
                            <span>By {blog.author || 'Admin'}</span>
                        </div>
                        <div className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            <span>{formatDate(blog.publishedDate || blog.createdAt)}</span>
                        </div>
                    </div>
                    
                    {/* Read Button/Link */}
                    <div className="mt-auto">
                        <span 
                            className="text-red-500 dark:text-teal-400 font-semibold text-sm hover:underline flex items-center transition"
                        >
                            Read Blog <ArrowRight className="w-4 h-4 ml-1" />
                        </span>
                    </div>
                </div>
            </div>
        </a>
    );
};


// =========================================================================
// Main Component: LatestBlogs (Rendering logic updated to match LatestArticle's grid)
// =========================================================================
const LatestBlogs = () => {
    const [blogs, setBlogs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filter logic to determine featured and smaller blogs
    const featuredBlog = blogs.length > 0 ? blogs[0] : null;
    const smallerBlogs = blogs.slice(1, 4);

    const fetchLatestBlogs = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(LATEST_BLOG_API_URL, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            });
            const result = await response.json();
            
            // ✅ ফিক্সড লজিক: API সফলভাবে কল হলে
            if (response.ok && result.status === 'success') {
                // ডেটা না থাকলেও সফল
                setBlogs(result.data || []); 
            } else {
                // API এরর বা status: 'error' হলে এরর দেখাবে
                throw new Error(result.message || "Failed to fetch blogs from API.");
            }
            
        } catch (err) {
            console.error("Fetch error:", err);
            // এরর মেসেজ সেট করা
            setError(`Could not load latest blogs. Please check the API URL and server logs. Error: ${err.message}`);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchLatestBlogs();
    }, [fetchLatestBlogs]);


    // =========================================================================
    // RENDER LOGIC
    // =========================================================================
    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-10 min-h-[300px]">
                <Loader2 className="w-8 h-8 animate-spin text-red-500 dark:text-teal-400" />
            </div>
        );
    }
    
    // API কল ফেইল হলে এই এরর মেসেজ দেখাবে
    if (error) {
        return <div className="text-center text-red-500 py-10">{error}</div>;
    }

    // API কল সফল কিন্তু কোনো ব্লগ ডেটা নেই
    if (blogs.length === 0) {
        return <div className="text-center text-gray-500 dark:text-gray-400 py-10">No latest blogs are currently published.</div>;
    }


    // Successful Render
    return (
        <section className="py-12 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-extrabold dark:text-gray-100 text-gray-900">Latest Blogs</h2>
                    {/* Adding 'See all' button */}
                    <a href="/all-blogs" 
                        className="text-red-500 dark:text-teal-400 font-semibold text-sm py-2 px-4 rounded-full border border-red-500 dark:border-teal-400 hover:bg-red-500 hover:text-white dark:hover:bg-teal-400 dark:hover:text-gray-900 transition duration-300">
                        See all Blogs
                    </a>
                </div>

                {/* Grid Layout (1 large + up to 3 smaller cards) - LatestArticle.jsx এর সাথে মিল রেখে */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* 1. বাম পাশের বড় ফিচারড ব্লগ */}
                    <div className="lg:col-span-1">
                        {featuredBlog && <ArticleCard blog={featuredBlog} isLarge={true} />}
                    </div>

                    {/* 2. ডান পাশের আর্টিকেলগুলো */}
                    <div className="lg:col-span-1 space-y-6 flex flex-col justify-between">
                        {/* small (top) */}
                        {smallerBlogs[0] && (<ArticleCard blog={smallerBlogs[0]} isSmall={true} />)}
                        {/* medium (middle) - This will be the tallest card */}
                        {smallerBlogs[1] && (<ArticleCard blog={smallerBlogs[1]} isMedium={true} />)}
                        {/* small (bottom) - This will be the third small card */}
                        {smallerBlogs[2] && (<ArticleCard blog={smallerBlogs[2]} isSmall={true} />)} 
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LatestBlogs;