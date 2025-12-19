import FaqSection from "@/components/blog/FaqSection";
import InterstitialAd from "@/components/blogads/InterstitialAd";
import LargeRectangleAd from "@/components/blogads/LargeRectangleAd";
import LeaderboardAd from "@/components/blogads/LeaderboardAd";
import MediumRectangleAd from "@/components/blogads/MediumRectangleAd";
import NativeInFeedAd from "@/components/blogads/NativeInFeedAd";
import Newsletter from "@/components/Newsletter";
import React from "react";
import StickyFooterAd from "@/components/blogads/StickyFooterAd";
import StickyVideoAd from "@/components/blogads/StickyVideoAd";
import SuggestedPosts from "@/components/blog/SuggestedPosts";
import VerticalSkyscraperAd from "@/components/blogads/VerticalSkyscraperAd";
import { Calendar, Clock, User } from "lucide-react";

// --- NEW IMPORT ---
// NOTE: CommentSection, LoveAndShare, CommentForm, CommentList ইমপোর্টগুলো বাদ দেওয়া হলো।


// app/blog/[subCategorySlug]/[blogSlug]/page.jsx (Sidebar Layout Restored)


// --- API CONFIGURATION ---
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";


// --- Data Fetching Function for Single Post ---
async function getBlogPost(permalink) {
    const url = `${API_BASE_URL}/blog/permalink/${permalink}`;
    
    console.log(`Fetching blog post from: ${url}`);
    
    try {
        const res = await fetch(url, { 
            next: { revalidate: 3600 } 
        });
        
        if (!res.ok) {
            console.error(`API Error: ${res.status} - ${res.statusText}`);
            return null;
        }
        
        const data = await res.json();
        // নিশ্চিত করা হলো যে API-এর ডেটার মধ্যে post.comments অন্তর্ভুক্ত আছে।
        if (!data.success || !data.content) {
             console.log(`[Blog Fetch] Content not found for permalink: ${permalink}`); 
             return null;
        }
        
        console.log(`[Blog Fetch] Successfully loaded post: ${data.content.title}`); 
        return data.content; 
    } catch (error) {
        console.error("Error fetching blog post:", error.message);
        return null; 
    }
}

// --- NEW Data Fetching Function for Admin-Selected Suggested Posts ---
async function getAdminSuggestedPosts(permalinks) {
    // যদি permalinks না থাকে বা খালি হয়, তাহলে খালি array রিটার্ন করুন
    if (!permalinks || permalinks.length === 0) {
        return [];
    }

    // এই endpoint টি blogRoute.js-এ আছে: /api/blog/suggested-articles-full
    const url = `${API_BASE_URL}/blog/suggested-articles-full`; 
    
    try {
        const res = await fetch(url, {
            method: 'POST', // এটি একটি POST রিকোয়েস্ট
            headers: {
                'Content-Type': 'application/json',
            },
            // Blog Model থেকে পাওয়া permalinks array টি body তে পাঠানো হচ্ছে
            body: JSON.stringify({ permalinks: permalinks }), 
            // 1 ঘন্টা ক্যাশ (revalidate)
            next: { revalidate: 3600 } 
        });

        if (!res.ok) {
            console.error(`Admin Suggested Posts API Error: ${res.status} - ${res.statusText}`);
            // API Error হলে খালি array রিটার্ন
            return [];
        }

        const data = await res.json();
        // ধরে নিচ্ছি API Response: { success: true, data: [article1, article2, ...] }
        // API থেকে আসা 'data' ফিল্ডটি রিটার্ন
        return data.data || []; 
    } catch (error) {
        console.error("Error fetching admin suggested posts:", error.message);
        return [];
    }
}


// --- Helper Functions ---

const formatPublishedDate = (dateString) => {
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch (e) {
        return "Unknown Date";
    }
};


// --- SuggestedPosts Wrapper (Server Component) ---
async function SuggestedPostsWrapper({ post, children }) { 
    
    const suggestedPermalinks = post.suggestedResources || []; 
    const relatedPosts = await getAdminSuggestedPosts(suggestedPermalinks); 
    
    return (
        // SuggestedPosts এখন সাইডবার হিসেবে রেন্ডার হবে (SuggestedPosts.jsx এ সেই লজিক থাকবে)
        <SuggestedPosts relatedPosts={relatedPosts}>
            {children}
        </SuggestedPosts>
    );
}


// --- MAIN SERVER COMPONENT ---
export default async function SingleBlogPage({ params }) {
    
    const blogPermalink = params.blogSlug;
    const post = await getBlogPost(blogPermalink); 

    if (!post) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <h1 className="text-3xl text-red-500 font-bold">404 - Blog Post Not Found!</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Could not find post with permalink: {blogPermalink}</p>
            </div>
        );
    }
    
    // --- Render Structure ---
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-500 py-6 sm:py-10 lg:py-12">
            
            {/* --- Fixed/Sticky Ads (Client Components) --- */}
            <StickyVideoAd />
            <StickyFooterAd />
            <InterstitialAd />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                
                {/* Blog Header (Only Title) */}
                <header className="text-center mb-6 sm:mb-8">
                    <h1 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight mb-2">
                        {post.title}
                    </h1>
                </header>
                
                {/* --- COVER PHOTO (Order 2) --- */}
                {post.coverPhotoUrl && (
                    <div className="mb-6 sm:mb-8 lg:mb-10 rounded-xl overflow-hidden shadow-xl sm:shadow-2xl border-2 sm:border-4 border-gray-200 dark:border-gray-800 transition-shadow duration-300">
                        <img 
                            src={post.coverPhotoUrl} 
                            alt={post.coverPhotoAlt || post.title} 
                            className="w-full h-auto object-cover max-h-[300px] sm:max-h-[500px]"
                        />
                    </div>
                )}

                {/* Metadata (Order 3) */}
                <div className="flex justify-start sm:justify-center items-center space-x-4 sm:space-x-6 text-sm text-gray-500 dark:text-gray-400 mb-8 sm:mb-10 border-b pb-4 dark:border-gray-700">
                    <span className="flex items-center space-x-1">
                        <User className="w-4 h-4 text-red-500" />
                        <span>{post.author || 'Admin'}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4 text-red-500" />
                        <span>{formatPublishedDate(post.publishedDate)}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-red-500" />
                        <span>{post.readTime || '5 min read'}</span> 
                    </span>
                </div>
                
                {/* 
                    🔥 IMPORTANT CHANGE: MAIN LAYOUT RESTORED 
                    - Added flex layout for desktop (lg:flex) to place suggested posts side-by-side.
                    - Suggested Posts is moved to order-2 (right side) on large screens.
                */}
                <div className="lg:flex lg:space-x-8 xl:space-x-10 space-y-8 lg:space-y-0">
                    
                    {/* A. Left Side (Blog Post Content - Takes 2/3 or 3/4 width on desktop) */}
                    <div className="w-full lg:w-2/3 xl:w-3/4 order-1 space-y-8 lg:space-y-12">
                        
                        {/* Expert Summary (Order 4) */}
                        <p className="text-lg sm:text-xl italic font-serif text-gray-700 dark:text-gray-300 p-5 
                                      border border-red-300 dark:border-red-700 
                                      bg-red-50 dark:bg-gray-800 
                                      rounded-xl shadow-lg transition-colors duration-300">
                            {post.expertSummary || `Admin panel থেকে আসা ${post.title} পোস্টের কোনো সামারি নেই।`}
                        </p>

                        {/* SLOT A: Leaderboard Banner */}
                        <LeaderboardAd />
                        
                        {/* Main Content */}
                        <div className="article-content max-w-none space-y-6 sm:space-y-8">
                            <div 
                                className="prose dark:prose-invert prose-headings:font-bold prose-headings:text-2xl lg:prose-headings:text-3xl prose-headings:mt-8 prose-headings:mb-3"
                                dangerouslySetInnerHTML={{ __html: post.articleContent }} 
                            />
                        </div>

                        {/* SLOT B: Large Rectangle Ad */}
                        <div className="mt-8">
                            <LargeRectangleAd />
                        </div>
                        
                        {/* FAQ Section (Client Component) */}
                        {post.faqEntries && post.faqEntries.length > 0 && (
                            <FaqSection faqs={post.faqEntries} />
                        )}

                        {/* --- Newsletter Component (Moved to the bottom of the main content column) --- */}
                        <div className="mt-12">
                            <Newsletter /> 
                        </div>

                    </div>
                    
                    {/* 
                        🔥 IMPORTANT CHANGE: Suggested Posts (Restored to Right Sidebar) 
                        - Used `SuggestedPostsWrapper` as the right sidebar.
                    */}
                    <div className="w-full lg:w-1/3 xl:w-1/4 order-2 sticky top-6 h-fit">
                        <SuggestedPostsWrapper 
                            post={post}
                        >
                            {/* Ads inside the sidebar area */}
                            <div className="space-y-6">
                                <VerticalSkyscraperAd />
                                <MediumRectangleAd />
                            </div>
                        </SuggestedPostsWrapper>
                    </div>
                       
                </div>
            </div>
        </div>
    );
}