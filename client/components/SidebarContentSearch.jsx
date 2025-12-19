"use client";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import { AlertTriangle, Loader2, Search } from "lucide-react";

// uploaded:SidebarContentSearch.jsx


// --- API Configuration ---
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';
// 🔥 সংশোধন: আর্টিকেল খোঁজার জন্য নয়, বরং আর্টিকেল তালিকা আনার জন্য সঠিক API রুট ব্যবহার করা হলো।
// যদি আপনার ArticleCardHorizontal এই রুট ব্যবহার করে থাকে: /article/all
const ARTICLE_LIST_API_URL = `${API_BASE_URL}/article/all`; 


// Date formatting helper
const formatDate = (dateString) => {
// ... (Date formatting helper remains the same)
};


// --- Article Item Component ---
const RecentArticleItem = ({ article }) => {
// ... (RecentArticleItem component remains the same)
};


// --- Main Component ---
export default function SidebarContentSearch() {
    
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState(''); 
    const limit = 5; 

    // --- API Data Fetching ---
    // ✅ সংশোধন: এই ফাংশনটি এখন শুধুমাত্র আর্টিকেল তালিকা লোড করবে
    const fetchArticles = useCallback(async () => { // query parameter removed
        setLoading(true);
        setError(null);
        
        const queryParams = new URLSearchParams({
            limit: limit,
            status: 'Published', 
        });

        // 🔥 URL পরিবর্তন: ARTICLE_SEARCH_API_URL এর বদলে ARTICLE_LIST_API_URL ব্যবহার করা হচ্ছে
        const url = `${ARTICLE_LIST_API_URL}?${queryParams.toString()}`;

        try {
            const response = await fetch(url);
            
            if (!response.ok) {
                // ত্রুটি সংশোধন: এখন API কল সফল না হলে 404 নয়, অন্য ত্রুটি দেখাবে
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            if (data.success) {
                // আর্টিকেল ডেটা 'articles' প্রোপার্টি থেকে লোড করা হচ্ছে
                const articlesData = data.articles; 
                setArticles(Array.isArray(articlesData) ? articlesData : []);
            } else {
                setError(data.message || 'Failed to fetch articles.');
                setArticles([]); 
            }

        } catch (err) {
            console.error("Fetch error for Sidebar Posts:", err);
            setError(`Could not load posts. Check API URL: ${ARTICLE_LIST_API_URL}. Error: ${err.message}`);
            setArticles([]); 
        } finally {
            setLoading(false);
        }
    }, [limit]); 
    
    useEffect(() => {
        // ডেটা লোড করা
        fetchArticles();
    }, [fetchArticles]);

    // 🔥 বাতিল করা হলো: যেহেতু সার্ভারে সার্চ API নেই, তাই ফ্রন্ট-এন্ড সার্চ ফর্মের লজিক বাতিল করা হলো
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        // এখন শুধু একটি নোটিশ দেখানো হবে
        alert("Search feature is currently disabled. Please build the '/article/search' API route first.");
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    
    return (
        <div className="p-6 rounded-lg bg-white shadow-md dark:bg-gray-800 transition duration-500">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-50 mb-4 border-b pb-2 border-gray-200 dark:border-gray-700">
                <Search className="inline w-5 h-5 mr-2 text-indigo-600 dark:text-yellow-400"/> Find Content
            </h3>
            
            {/* সার্চ ফর্ম - আপাতত শুধুমাত্র ইনপুট হিসেবে থাকবে */}
            <form onSubmit={handleSearchSubmit} className="mb-6 relative">
                <input
                    type="search"
                    placeholder="Search articles (Disabled)..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    // ✅ স্টাইল পরিবর্তন: ডিজেবলড বোঝানোর জন্য
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-gray-300 focus:border-gray-300 bg-gray-100 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-400 dark:placeholder-gray-500 pr-10 cursor-not-allowed"
                    disabled // ✅ ডিজেবলড
                />
                <button type="button" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 transition" disabled>
                    <Search className="w-5 h-5"/>
                </button>
            </form>

            {/* আর্টিকেল ডিসপ্লে সেকশন (সাম্প্রতিক পোস্ট) */}
            <div>
                <h4 className="text-md font-semibold text-gray-800 dark:text-gray-100 mb-4">
                    🔥 Recent Posts
                </h4>
                
                {/* ... (loading, error, articles.length > 0 conditions remain the same) */}
                {loading ? (
                    // ... (Loading state)
                    <div className="text-center py-4">
                        <Loader2 className="w-6 h-6 animate-spin text-indigo-500 dark:text-yellow-400 mx-auto"/>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Loading...</p>
                    </div>
                ) : error ? (
                    // ... (Error state)
                    <div className="text-center py-4 text-red-500 dark:text-red-400 text-sm">
                        <AlertTriangle className="w-5 h-5 mx-auto mb-1"/>
                        {error}
                    </div>
                ) : articles.length > 0 ? (
                    <ul className="space-y-4">
                        {articles.map((article) => (
                            <RecentArticleItem key={article._id} article={article} />
                        ))}
                    </ul>
                ) : (
                    // ... (No articles found state)
                    <div className="text-center py-4 text-gray-500 dark:text-gray-400 text-sm">
                        No recent articles found.
                    </div>
                )}
            </div>
        </div>
    );
}