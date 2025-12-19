"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { AlertTriangle, ArrowRight, Clock, Loader2 } from "lucide-react";

// ArticleCardHorizontal.jsx (ArticleListSection কম্পোনেন্ট) - চূড়ান্ত ফাইল

// --- API Configuration ---
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';
// ✅ সংশোধন: রাউট অনুযায়ী, list এর জন্য /list যোগ করা হলো
const ARTICLE_LIST_API_URL = `${API_BASE_URL}/article/list`; 

// ArticleCardHorizontal এখন একটি Article List Component হবে
// 🔥 এটি categorySlug প্রপস হিসেবে নেবে
export default function ArticleListSection({ categorySlug, title, limit = 5 }) { 
    
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- API Data Fetching ---
    useEffect(() => {
        // যদি categorySlug না পাওয়া যায়, তবে লোড হবে না
        if (!categorySlug) {
            setLoading(false);
            setError("Error: Category Slug is missing.");
            return;
        }

        // ✅ Query Parameter যোগ করা হলো
        const queryParams = new URLSearchParams({
            categorySlug: categorySlug,
            limit: limit,
            // ক্লায়েন্ট সাইটের জন্য শুধু Published কন্টেন্ট লোড করা
            status: 'Published', 
            // অন্য অপশন: sortBy: 'publishedDate'
        });

        // চূড়ান্ত API URL তৈরি করা হলো
        const FINAL_API_URL = `${ARTICLE_LIST_API_URL}?${queryParams.toString()}`;

        const fetchArticles = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch(FINAL_API_URL);
                
                if (!response.ok) {
                    throw new Error(`Failed to fetch articles (Status: ${response.status})`);
                }
                
                const result = await response.json();
                
                // ✅ সংশোধন: সার্ভার থেকে আসা ডেটা result.data-এর মধ্যে আছে
                // যদি কোনো আর্টিকেল না থাকে, result.data খালি অ্যারে দেবে।
                setArticles(Array.isArray(result.data) ? result.data : []);
                
            } catch (err) {
                console.error("Error fetching articles:", err);
                setError(`Failed to load articles for category: ${categorySlug}`);
                setArticles([]);
            } finally {
                setLoading(false);
            }
        };

        fetchArticles();
        
    }, [categorySlug, limit]); 

    // --- Conditional Rendering ---
    if (loading) {
        return (
            <div className="flex justify-center items-center p-12 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
                <Loader2 className="w-6 h-6 animate-spin text-indigo-600 dark:text-yellow-400" />
                <span className="ml-3 text-lg font-semibold text-gray-700 dark:text-gray-300">Loading articles...</span>
            </div>
        );
    }
    
    if (error || articles.length === 0) {
        const message = error 
            ? error 
            : `No published articles found in this category (${categorySlug}).`;
            
        return (
            <div className={`flex flex-col justify-center items-center p-12 rounded-xl shadow-lg ${error ? 'bg-red-50 dark:bg-red-900/50' : 'bg-gray-50 dark:bg-gray-800'}`}>
                <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-300" />
                <span className="mt-3 text-base font-medium text-gray-700 dark:text-gray-300 text-center">{message}</span>
            </div>
        );
    }
    
    // --- Article Card Rendering ---
    return (
        <section className="space-y-6">
            {/* ❌ title প্রপস দ্বারা তৈরি হওয়া হেডিংটি এখান থেকে রিমুভ করা হলো। */}
            
            {articles.map(article => (
                // ✅ Note: Passing article data to the single card component
                <ArticleCard key={article._id} content={article} />
            ))}
        </section>
    );
}


// --- Single Card Component (আগের ডিজাইন বজায় রাখা হলো) ---
const ArticleCard = ({ content }) => {
    
    // 🔥 সংশোধন: articleSlug-এর জন্য সঠিক URL তৈরি করা হলো: /article/[categorySlug]/[articleSlug]
    // category object এবং category.slug আছে কিনা নিশ্চিত করতে হবে
    const categorySlug = content.category?.slug || 'uncategorized'; 
    const articleUrl = `/article/${categorySlug}/${content.permalink}`;

    return (
        <article className="flex flex-col md:flex-row bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl dark:hover:shadow-indigo-600/30">
            
            {/* ইমেজ সেকশন */}
            <div className="md:w-1/3 h-48 md:h-auto overflow-hidden">
                <Link href={articleUrl}>
                    <img 
                        // content.coverPhotoUrl আপনার মডেলে সেভ হওয়া ফিল্ড
                        src={content.coverPhotoUrl} 
                        alt={content.title} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                </Link>
            </div>

            {/* টেক্সট কন্টেন্ট */}
            <div className="md:w-2/3 p-6 flex flex-col justify-center">
                
                {/* ক্যাটেগরি */}
                <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-yellow-400">
                    {/* এখানে Category-এর data-টি populate হয়ে আসবে */}
                    {/* content.category?.name ব্যবহার করুন */}
                    {content.category ? content.category.name.toUpperCase() : 'UNCATEGORIZED'}
                </p>
                
                {/* শিরোনাম */}
                <h2 className="mt-1 text-xl font-bold text-gray-900 dark:text-gray-50 hover:text-indigo-700 dark:hover:text-yellow-500 transition duration-300 cursor-pointer">
                    <Link href={articleUrl}>{content.title}</Link>
                </h2>
                
                {/* সারসংক্ষেপ */}
                <p className="mt-3 text-gray-600 dark:text-gray-400 text-sm line-clamp-3">
                    {content.expertSummary}
                </p>
                
                <div className="mt-4 flex items-center justify-between">
                    {/* রিডিং টাইম */}
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <Clock className="w-4 h-4 mr-1"/>
                        <span>{content.readTime || '5 min'} read</span>
                    </div>

                    {/* ✅ Read More বাটন */}
                    <div>
                        <Link 
                            href={articleUrl} 
                            className="inline-flex items-center text-sm font-semibold text-indigo-600 dark:text-yellow-400 hover:text-indigo-800 dark:hover:text-yellow-500 transition duration-300"
                        >
                            Read More
                            <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    );
}