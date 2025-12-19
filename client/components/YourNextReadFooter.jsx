// components/YourNextReadFooter.jsx (চূড়ান্ত আপডেট)

"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link"; 
import { Loader2 } from "lucide-react"; // ধরে নিলাম আপনি Lucide Icons ব্যবহার করছেন

// --- API Configuration ---
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';
const SPOTLIGHT_API = `${API_BASE_URL}/spotlight`; 

// ফলব্যাক পাথের জন্য কনস্ট্যান্ট
const DEFAULT_IMAGE_PATH = '/Assets/images/default_blog_cover.jpg'; 

// লোডিং স্টেট এর জন্য ডামি ডেটা
const dummyContent = Array(4).fill({ 
    id: 0, 
    title: 'Loading Blog...', 
    image: DEFAULT_IMAGE_PATH,
    slug: '#',
});

const YourNextReadFooter = () => {
    const [spotlightData, setSpotlightData] = useState(null); 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSpotlight = async () => {
            setLoading(true);
            try {
                const response = await fetch(SPOTLIGHT_API, { cache: 'no-store' }); 
                const result = await response.json();

                if (response.ok && result.success && result.data) {
                    setSpotlightData(result.data);
                } else {
                    console.error("API response not successful:", result.message);
                    setSpotlightData({ categoryId: null, categoryName: null, content: [] });
                }

            } catch (err) {
                console.error("Error fetching spotlight content:", err);
                setError(err.message);
                setSpotlightData({ categoryId: null, categoryName: null, content: [] });
            } finally {
                setLoading(false);
            }
        };

        fetchSpotlight();
    }, []);

    if (loading) {
        // লোডিং স্ক্রিন
        return (
            <div className="bg-gray-100 dark:bg-black py-10">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 flex items-center text-gray-900 dark:text-white">
                        <span className="mr-3">📚</span> Loading Spotlight...
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {dummyContent.map((_, index) => (
                            <div key={index} className="animate-pulse bg-gray-200 dark:bg-gray-800 rounded-lg h-64"></div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }
    
    // ডেটা না থাকলে (বা এরর থাকলে) কিছু দেখানো হবে না 
    if (!spotlightData || spotlightData.content.length === 0) {
        return null; 
    }

    const { categoryName, content } = spotlightData;

    return (
        <div className="bg-gray-100 dark:bg-black py-10 border-t border-gray-300 dark:border-gray-800">
            <div className="container mx-auto px-4">
                {/* 🎯 ফিক্স ১ ও ৩: নতুন হেডিং ডিজাইন */}
                <h2 className="text-3xl font-extrabold mb-8 flex items-center text-gray-900 dark:text-white">
                    <span className="mr-3 text-yellow-500 text-4xl">✨</span> 
                    <span className="text-indigo-600 dark:text-indigo-400">Your Next</span> 
                    <span className="ml-2 bg-indigo-600 text-white dark:bg-yellow-500 dark:text-gray-900 px-3 py-1 rounded-full text-xl leading-none">
                        Read
                    </span>
                    {/* ক্যাটাগরির নাম যদি থাকে, তবে তা ছোট করে দেখানো হলো */}
                   
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {content.slice(0, 4).map((article, index) => (
                        <Link 
                            key={article.id || index} 
                            href={`/blog/${article.subcategorySlug || 'default-category'}/${article.slug}`}
                            className="group block no-underline"
                        >
                            <article className="bg-white dark:bg-gray-900 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden h-full flex flex-col">
                                
                                {/* কভার ফটো সেকশন */}
                                <div className="overflow-hidden">
                                    {article.image && (
                                        <img 
                                            src={article.image} 
                                            alt={article.alt || article.title} 
                                            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                                            onError={(e) => { 
                                                e.target.onerror = null; 
                                                e.target.src=DEFAULT_IMAGE_PATH; 
                                            }}
                                        />
                                    )}
                                </div>
                                
                                {/* 🎯 ফিক্স ২: টাইটেলের মার্জিন কমানো এবং টেক্সট সাইজ ফিক্স করা */}
                                <h3 className="
                                    mt-3 px-4 text-base font-semibold text-gray-800 dark:text-gray-100 
                                    group-hover:text-indigo-600 dark:group-hover:text-yellow-400 
                                    transition duration-300 line-clamp-2 
                                ">
                                    {article.title}
                                </h3>
                                
                                {/* রিড মোর বাটন */}
                                <p className="px-4 pb-4 mt-1 text-sm text-indigo-600 dark:text-yellow-400 font-medium">
                                    Read Now &rarr;
                                </p>
                            </article>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default YourNextReadFooter;