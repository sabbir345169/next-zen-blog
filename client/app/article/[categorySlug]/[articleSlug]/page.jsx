import CommentForm from "@/components/article/CommentForm";
import CommentList from "@/components/article/CommentList";
import CommentSection from "@/components/article/CommentSection";
import FaqSection from "@/components/article/FaqSection";
import Image from "next/image";
import InArticleAd from "@/components/articleAds/InArticleAd";
import Link from "next/link";
import React from "react";
import SocialInteraction from "@/components/article/SocialInteraction";
import SuggestedPosts from "@/components/article/SuggestedPosts";
import { Calendar, Clock, User } from "lucide-react";

// page.jsx


// --- ইউটিলিটি ফাংশন ---

// প্রকাশিত তারিখকে English ফরম্যাটে রূপান্তর
const formatPublishedDate = (dateString) => {
    try {
        const date = new Date(dateString); 
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch (e) {
        return "Published Date";
    }
};


// --- ডেটা ফেচিং ফাংশন (আর্টিকেল ডেটা) ---

async function fetchArticleData(permalink) {
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
    if (!API_BASE_URL) {
        console.error("FATAL: NEXT_PUBLIC_API_BASE_URL is not defined.");
        return null;
    }
    
    const url = `${API_BASE_URL}/article/permalink/${permalink}`;
    
    try {
        const res = await fetch(url, {
            next: { revalidate: 3600 } 
        });

        if (!res.ok) {
            if (res.status === 404) {
                 return null;
            }
            throw new Error(`Failed to fetch article data: ${res.statusText}`);
        }

        return res.json(); 
    } catch (error) {
        console.error("Error fetching article:", error);
        return null;
    }
}

// export default async function ArticlePage({ params }) { 
export default async function Page({ params }) { // Renamed to Page for standard practice
    const { articleSlug } = params; 
    const article = await fetchArticleData(articleSlug);

    if (!article) {
        return (
            <div className="py-20 text-center">
                <h1 className="text-3xl font-bold text-red-600">Article Not Found!</h1>
                <Link href="/" className="mt-6 inline-block px-6 py-3 bg-red-500 text-white font-semibold rounded-full hover:bg-red-600 transition">
                    Go to Home Page
                </Link>
            </div>
        );
    }
    
    // ডেটা থেকে প্রয়োজনীয় ভ্যালুগুলি ডিস্ট্রাকচার করা
    const { 
        title, 
        author, 
        publishedDate, 
        readTime, 
        expertSummary, 
        articleContent, 
        coverPhotoUrl, 
        coverPhotoAlt,
        faqEntries,
        suggestedResources, 
        comments = [], // comments অ্যারে ডিস্ট্রাকচার করা হলো
    } = article;
    
    const articlePermalink = article.permalink; // Permalink API কলের জন্য
    const suggestedPermalinks = suggestedResources || []; 
    
    const initialLoves = article.loves || 0; 
    
    // ✅ FIX 1: approvedComments variable-ti shudhu SocialInteraction-er count-er jonne rakha holo.
    const approvedComments = comments.filter(c => c.isApproved); 
    const initialCommentsCount = approvedComments.length;
    
    // ✅ FIX 2: All comments pass kora holo jate Unapproved comments refresh korleo thake.
    const allComments = comments; 
    
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                {/* 🔴 গুরুত্বপূর্ণ পরিবর্তন: ছোট স্ক্রিনে Suggested Posts (ডানদিকের কলাম) শেষে দেখানোর জন্য অর্ডার পরিবর্তন করা হলো।
                    Main Content (A) এর অর্ডার: 1 (সব স্ক্রিনেই)
                    Sidebar (B) এর অর্ডার: 2 (ছোট স্ক্রিনে শেষে), lg:order-2 (বড় স্ক্রিনে ডানদিকে) 
                */}
                <div className="flex flex-wrap lg:flex-nowrap gap-10">
                    
                    {/* A. বাম দিক (Main Content) - ছোট স্ক্রিনে সবসময় আগে (order-1) থাকবে */}
                    <div className="w-full lg:w-2/3 xl:w-3/4 order-1">
                        
                        {/* আর্টিকেল হেডার (টাইটেল এবং মেটা ডেটা) */}
                        <header className="mb-8">
                            {/* 1. টাইটেল */}
                            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4">
                                {title}
                            </h1>
                            {/* 2. কভার ছবি - ছোট স্ক্রিনে টাইটেলের নিচে আনতে এটি এখানে মুভ করা হলো */}
                            {coverPhotoUrl && (
                                <div className="relative w-full h-80 sm:h-96 rounded-xl overflow-hidden shadow-xl mb-8">
                                    <Image
                                        src={coverPhotoUrl}
                                        alt={coverPhotoAlt || title}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                        className="transition duration-500 ease-in-out hover:scale-105"
                                        priority 
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent"></div>
                                </div>
                            )}
                            
                            {/* 3. মেটা ডেটা (Author, Date, Read Time) */}
                            <div className="flex flex-wrap items-center text-sm text-gray-500 dark:text-gray-400 space-x-4">
                                <span className="flex items-center">
                                    <User className="w-4 h-4 mr-1.5" />
                                    <span className="font-semibold text-red-600">{author || "Unknown Author"}</span>
                                </span>
                                <span className="flex items-center">
                                    <Calendar className="w-4 h-4 mr-1.5" />
                                    {formatPublishedDate(publishedDate)}
                                </span>
                                <span className="flex items-center">
                                    <Clock className="w-4 h-4 mr-1.5" />
                                    {readTime ? `${readTime} min Read` : 'Time not available'}
                                </span>
                            </div>
                        </header>
                        
                        {/* 4. সোশ্যাল ইন্টারেকশন (Love, Share, Comment Count) - মেটা ডেটার পর */}
                        <SocialInteraction 
                            initialLoves={initialLoves}
                            articlePermalink={articlePermalink} 
                            initialCommentsCount={initialCommentsCount} // Still uses approved count
                            className="my-6" // ✅ স্পেসিং যোগ করা হলো
                        />
                        
                        {/* 5. এক্সপার্ট সামারি */}
                        {expertSummary && (
                            <blockquote className="p-4 mb-8 border-l-4 border-red-500 bg-red-50/50 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300 italic rounded-md shadow-inner">
                                <p className="text-lg font-medium">{expertSummary}</p>
                            </blockquote>
                        )}

                        
                        {/* 6. মূল আর্টিকেল কনটেন্ট */}
                        <div 
                            className="prose prose-lg dark:prose-invert max-w-none text-gray-800 dark:text-gray-200"
                            dangerouslySetInnerHTML={{ __html: articleContent }}
                        />

                        {/* In-Article Ad Slot */}
                        <InArticleAd className="my-8" />
                        
                        {/* 7. FAQ সেকশন */}
                        {faqEntries && faqEntries.length > 0 && (
                            <FaqSection faqEntries={faqEntries} className="mt-12" />
                        )}
                        
                        {/* 8. Comment Section (Comment List এবং Comment Form) */}
                        <CommentSection 
                            initialComments={allComments} // ✅ Passed all comments
                            articlePermalink={articlePermalink}
                        />
                        
                    </div>
                    
                    {/* B. ডান দিক (Sidebar) - ছোট স্ক্রিনে শেষে (order-2) এবং বড় স্ক্রিনে ডানদিকে (lg:order-2) থাকবে */}
                    {/* ✅ গুরুত্বপূর্ণ পরিবর্তন: order-2 করা হলো ছোট স্ক্রিনে শেষে দেখানোর জন্য। */}
                    <div className="w-full lg:w-1/3 xl:w-1/4 order-2 lg:order-2 space-y-8">
                        {/* 9. Suggested Posts */}
                        <SuggestedPosts initialSuggestedPermalinks={suggestedPermalinks} /> 
                        
                        {/* অ্যাড স্লট কম্পোনেন্টগুলি (MediumRectangleAd, VerticalSkyscraperAd) রিমুভ করা হয়েছে */}
                    </div>
                       
                </div>
            </div>
        </div>
    );
}