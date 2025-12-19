"use client";
import ArticleCardHorizontal2 from "./ArticleCardHorizontal2";
import React, { useEffect, useState } from "react";
import { Loader2, Zap } from "lucide-react";

// components/RelatedReadsSection.jsx

// --- API Configuration ---
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';
const RELATED_READS_GET_API = `${API_BASE_URL}/related-reads`; 

/**
 * এই কম্পোনেন্টটি একটি নির্দিষ্ট ক্যাটাগরির জন্য রিলেটেড আর্টিকেল ফেচ করে প্রদর্শন করে।
 * @param {string} props.categorySlug - বর্তমান আর্টিকেলের ক্যাটাগরি স্লাগ।
 */
const RelatedReadsSection = ({ categorySlug }) => {
    const [relatedArticles, setRelatedArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!categorySlug) {
            setLoading(false);
            return;
        }

        const fetchRelatedReads = async () => {
            setLoading(true);
            setError(null);
            try {
                // API কল: GET /api/related-reads/:categorySlug
                const response = await fetch(`${RELATED_READS_GET_API}/${categorySlug}`);

                if (response.ok) {
                    const result = await response.json();
                    if (result.success) {
                        setRelatedArticles(result.data || []);
                    } else {
                        setError(result.message || "Failed to fetch related reads data.");
                        setRelatedArticles([]);
                    }
                } else {
                    const errorText = await response.text();
                    throw new Error(`HTTP Error ${response.status}: ${errorText || 'API call failed'}`);
                }

            } catch (err) {
                console.error("Fetch Error for Related Reads:", err.message);
                setError(`Could not load related reads: ${err.message}`);
                setRelatedArticles([]);
            } finally {
                setLoading(false); // নিশ্চিতভাবে লোডিং স্টেট বন্ধ করা
            }
        };

        fetchRelatedReads();
    }, [categorySlug]);


    // =================================================================
    // RENDER LOGIC
    // =================================================================

    if (loading) {
        return (
            <section className="py-8">
                <div className="text-center text-gray-500 dark:text-gray-400">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-indigo-600 dark:text-teal-400" />
                    Loading related reads...
                </div>
            </section>
        );
    }

    if (error) {
         // API এ এরর থাকলে এরর মেসেজ ডিসপ্লে করা
        return (
            <section className="py-8">
                 <div className="text-center text-red-500 bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                    Error: {error}
                </div>
            </section>
        );
    }
    
    if (relatedArticles.length === 0) {
        // কোনো আর্টিকেল না থাকলে, কম্পোনেন্টটি ডিসপ্লে করা হবে না
        return null;
    }
    
    // সফল রেন্ডার
    return (
        <section className="py-8 border-t border-gray-200 dark:border-gray-700 mt-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
                <Zap className="w-5 h-5 mr-2 text-indigo-600 dark:text-teal-400" />
                Related Reads
            </h2>

            {/* 🔥 ফিক্স: উল্লম্ব তালিকার পরিবর্তে গ্রিড লেআউট */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6"> 
                {relatedArticles.map((article) => {
                    
                    const authorName = article.author?.name || 'Anonymous';
                    // 🔥 REMOVED: authorImage আর প্রয়োজন নেই
                    const authorImage = article.author?.image || '/Assets/images/default_author.jpg';
                    
                    // সার্ভার থেকে আসা ডেটা
                    const articleCategorySlug = article.categorySlug || 'uncategorized'; 
                    const articlePermalink = article.slug || 'missing-slug'; 

                    if (!article || !article._id || !article.title) {
                        return null; 
                    }

                    return (
                        <ArticleCardHorizontal2 
                            key={article._id}
                            // ✅ URL তৈরির জন্য প্রপস
                            categorySlug={articleCategorySlug} 
                            articleSlug={articlePermalink} // articleSlug
                            
                            category={article.categoryName} 
                            title={article.title}
                            image={article.coverImage || '/Assets/images/default_cover.jpg'}
                            summary={article.summary || 'সংক্ষিপ্ত সারমর্ম এখানে প্রদর্শিত হবে।'}
                            authorName={authorName} 
                            // 🔥 REMOVED: authorImage প্রপটি পাঠানো হচ্ছে না
                            // authorImage={authorImage} 
                            publishedDate={article.publishedDate}
                        />
                    );
                })}
            </div>
        </section>
    );
};

export default RelatedReadsSection;