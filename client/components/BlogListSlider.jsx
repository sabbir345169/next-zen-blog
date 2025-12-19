"use client";
import React, { useCallback, useEffect, useState } from "react";
import { AlertTriangle, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { useParams } from "next/navigation";

// ✅ useParams ইম্পোর্ট করা হলো URL থেকে স্ল্যাগটি পাওয়ার জন্য

// components/BlogListSlider.jsx

// --- API Configuration ---
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';
// API URL এখন স্ল্যাগ ছাড়া তৈরি করা হলো, যা পরে useParams থেকে পাওয়া স্ল্যাগ দিয়ে পূর্ণ হবে
const FLEXIBLE_CONTENT_BASE_API = `${API_BASE_URL}/flexible-content`; 

export default function BlogListSlider() {
    // ✅ useParams থেকে subCategorySlug নেয়া হলো
    const params = useParams();
    // এই স্ল্যাগটি আপনার URL-এর [subCategorySlug] অংশ থেকে আসবে
    const subCategorySlug = params.subCategorySlug; 

    const [currentIndex, setCurrentIndex] = useState(0);
    const [featuredPosts, setFeaturedPosts] = useState([]); // API থেকে লোড হওয়া ডেটা
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- API Data Fetching ---
    useEffect(() => {
        // যদি স্ল্যাগ না থাকে (যেমন লোড হচ্ছে বা ভুল URL), তবে ফেচ করা হবে না
        if (!subCategorySlug) {
             setLoading(false);
             setError("Error: subCategorySlug is missing in URL parameters.");
             return;
        }

        const FINAL_API_URL = `${FLEXIBLE_CONTENT_BASE_API}/${subCategorySlug}`;

        const fetchSliderData = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch(FINAL_API_URL);
                
                if (!response.ok) {
                    throw new Error(`Failed to fetch slider data (Status: ${response.status})`);
                }
                
                const result = await response.json();
                
                // ✅ সংশোধন: সার্ভার থেকে আসা ডেটার structure অনুযায়ী 'sections' অ্যারেটি ব্যবহার করা হলো
                // যদি content পাওয়া যায়: result.data.sections
                // যদি content না পাওয়া যায়: result.data.sections (যা খালি অ্যারে)
                const sections = (result.data && result.data.sections && Array.isArray(result.data.sections)) 
                    ? result.data.sections 
                    : []; 
                    
                setFeaturedPosts(sections);
                
            } catch (err) {
                console.error("Error fetching slider data:", err);
                setError(`Failed to load slider content for '${subCategorySlug}': ${err.message}`);
                setFeaturedPosts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchSliderData();
        
    }, [subCategorySlug]); // স্ল্যাগ পরিবর্তন হলে ডেটা পুনরায় ফেচ করা হবে

    // স্লাইড লজিক এবং রেন্ডারিং অংশ অপরিবর্তিত আছে।

    const prevSlide = useCallback(() => {
        if (featuredPosts.length === 0) return;
        setCurrentIndex((prevIndex) => 
            (prevIndex === 0 ? featuredPosts.length - 1 : prevIndex - 1)
        );
    }, [featuredPosts.length]);

    const nextSlide = useCallback(() => {
        if (featuredPosts.length === 0) return;
        setCurrentIndex((prevIndex) => 
            (prevIndex === featuredPosts.length - 1 ? 0 : prevIndex + 1)
        );
    }, [featuredPosts.length]);
    
    // Auto-slide functionality
    useEffect(() => {
        if (featuredPosts.length > 1) {
             const timer = setInterval(() => {
                nextSlide();
            }, 6000); 
            return () => clearInterval(timer);
        }
    }, [featuredPosts, nextSlide]);

    // --- Conditional Rendering (Design 100% Unchanged) ---
    if (loading) {
        return (
            <div className="flex justify-center items-center h-80 bg-gray-200 dark:bg-gray-800 rounded-2xl shadow-2xl mb-8">
                <Loader2 className="w-8 h-8 animate-spin text-red-500" />
                <span className="ml-3 text-lg font-semibold text-gray-700 dark:text-gray-300">Loading featured content...</span>
            </div>
        );
    }
    
    if (featuredPosts.length === 0) {
        const message = error 
            ? error 
            : `No featured content found for the slug: ${subCategorySlug}.`;
            
        return (
            <div className={`flex flex-col justify-center items-center h-80 rounded-2xl shadow-2xl mb-8 p-4 ${error ? 'bg-red-100 dark:bg-red-900/50' : 'bg-gray-200 dark:bg-gray-800'}`}>
                {error ? (
                    <>
                        <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-300" />
                        <span className="mt-2 text-lg font-semibold text-red-700 dark:text-red-300 text-center">{message}</span>
                    </>
                ) : (
                    <span className="text-lg font-semibold text-gray-700 dark:text-gray-300 text-center">{message}</span>
                )}
            </div>
        );
    }

    // ✅ এখানে ধরে নেওয়া হলো আপনার সেকশন ডেটা স্লাইডারের জন্য প্রয়োজনীয় ফিল্ডগুলি ধারণ করে:
    // heading (title), paragraph (summary), imageURL, category
    const currentPost = featuredPosts[currentIndex];

    return (
        <div className="relative w-full h-80 rounded-2xl overflow-hidden shadow-2xl mb-8">
            {/* স্লাইড ইমেজ */}
            <img 
                // ✅ imageURL ব্যবহার করা হলো
                src={currentPost.imageURL} 
                alt={currentPost.altText || currentPost.heading} 
                className="w-full h-full object-cover transition-opacity duration-500"
            />
            {/* ওভারলে */}
            <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6 md:p-10">
                
                {/* // ক্যাটাগরি ট্যাগ (Category Badge) রিমুভ করা হলো:
                <span className="text-xs font-bold tracking-widest text-white uppercase bg-red-500/80 dark:bg-teal-400/80 px-2 py-1 rounded-full w-fit mb-2">
                    {currentPost.category || currentPost.type.toUpperCase()} 
                </span> 
                */}

                {/* শিরোনাম */}
                <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-2">
                    {currentPost.heading}
                </h2>
                
                {/* সারসংক্ষেপ */}
                <p className="text-sm text-gray-200 hidden sm:block">
                    {currentPost.paragraph}
                </p>

            </div>

            {/* নেভিগেশন বাটন */}
            <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition"
                aria-label="Previous slide"
            >
                <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition"
                aria-label="Next slide"
            >
                <ChevronRight className="w-5 h-5" />
            </button>
            
            {/* ডট ইন্ডকেটর */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {featuredPosts.map((_, index) => (
                    <div
                        key={index}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            index === currentIndex ? 'bg-white w-5' : 'bg-gray-400/70'
                        }`}
                        onClick={() => setCurrentIndex(index)}
                    ></div>
                ))}
            </div>
        </div>
    );
}