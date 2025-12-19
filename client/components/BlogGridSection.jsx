// BlogGridSection.jsx
"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { ArrowRight, Clock, Loader2, User } from "lucide-react"; // MessageSquare রিমুভ করা হলো

// API Base URL - client-side
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api"; 

const BLOG_LIST_API = `${API_BASE_URL}/blog/list`; 

// --- Utility Functions ---

// Slug to Title Case (এই ফাংশনটি এখন ব্যবহার করা হচ্ছে না, তবে রেখে দেওয়া হলো)
const capitalizeSlug = (slug) => {
    if (!slug) return '';
    return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

// Date Formatting
const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
        });
    } catch (e) {
        return 'Invalid Date';
    }
};

// --- BlogCard Component (Modified) ---
const BlogCard = ({ post }) => {
    const subCategorySlug = post.subcategory?.slug || 'general'; 
    const blogUrl = `/blog/${subCategorySlug}/${post.permalink}`;

    return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl">
        
        {/* কভার ফটো - 🔥 FIX 1: উচ্চতা h-40 থেকে বাড়িয়ে h-56 করা হলো */}
        <div className="relative h-56 overflow-hidden">
            <img 
                src={post.coverPhotoUrl || '/default-blog-cover.jpg'}
                alt={post.coverPhotoAlt || post.title} 
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
            {/* 🔥 FIX 2: সাব-ক্যাটাগরি ব্যাজটি সম্পূর্ণরূপে রিমুভ করা হলো */}
            {/* <span className="absolute top-4 left-4 text-xs font-bold tracking-widest text-white uppercase bg-red-500/80 dark:bg-teal-400/80 px-3 py-1 rounded-full">
                {capitalizeSlug(post.subcategory?.name || subCategorySlug) || 'General'}
            </span>
            */}
        </div>

        <div className="p-6">
            {/* Metadata */}
            <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                <span className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    {post.author || 'Admin'}
                </span>
                <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {formatDate(post.publishedDate)}
                </span>
            </div>

            {/* Title - 🔥 FIX 3: ফন্ট সাইজ text-xl থেকে কমিয়ে text-lg করা হলো */}
            <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug mb-3">
                <Link 
                    href={blogUrl} 
                    className="hover:text-red-600 dark:hover:text-teal-400 transition"
                >
                    {post.title}
                </Link>
            </h3>

            {/* Expert Summary - 🔥 FIX 4: ফন্ট সাইজ text-sm এবং রঙ text-gray-500 করা হলো */}
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                {post.expertSummary}
            </p>

            {/* Read More Link */}
            <Link 
                href={blogUrl} 
                className="inline-flex items-center text-red-600 dark:text-teal-400 font-semibold hover:text-red-700 dark:hover:text-teal-300 transition"
            >
                Read More
                <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
        </div>
    </div>
)};


// --- Main BlogGridSection Component (Unchanged from last fix) ---
export default function BlogGridSection({ subCategorySlug }) {
    const [blogPosts, setBlogPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBlogs = async (slug) => {
            setIsLoading(true);
            setError(null);
            
            const API_URL = `${BLOG_LIST_API}?subCategorySlug=${slug}&page=1&limit=9&status=Published`; 
            
            try {
                const response = await fetch(API_URL);
                
                if (!response.ok) {
                    const errorData = await response.json().catch(() => ({ 
                        message: `HTTP Error: ${response.status}`,
                        error: `HTTP Error: ${response.status}`
                    }));
                    throw new Error(errorData.message || errorData.error || `Failed to fetch blog posts (Status: ${response.status})`);
                }
                
                const result = await response.json();
                
                if (result.success && Array.isArray(result.data)) {
                    setBlogPosts(result.data);
                } else {
                     throw new Error(result.message || "Received unexpected response structure from API.");
                }
                
            } catch (err) {
                console.error("Fetch error:", err.message);
                setError(err.message || "Failed to load blog posts. Please check your API server.");
                setBlogPosts([]);
            } finally {
                setIsLoading(false);
            }
        };

        if (subCategorySlug) {
            fetchBlogs(subCategorySlug);
        } else {
            setError("Error: SubCategory Slug is missing.");
            setIsLoading(false);
        }
    }, [subCategorySlug]); 

    // --- Conditional Rendering ---

    if (isLoading) {
        return (
            <div className="flex-1 lg:w-3/4 mt-8">
                <div className="p-8 text-center bg-white dark:bg-gray-800 rounded-xl shadow-lg flex flex-col items-center justify-center h-48">
                    <Loader2 className="w-8 h-8 text-red-500 dark:text-teal-400 animate-spin mb-4" />
                    <p className="text-xl text-gray-600 dark:text-gray-400">Loading posts...</p>
                </div>
            </div>
        );
    }

    if (error) {
         return (
            <div className="flex-1 lg:w-3/4 mt-8">
                <div className="p-8 text-center bg-white dark:bg-gray-800 rounded-xl shadow-lg">
                    <p className="text-xl text-red-500 dark:text-teal-400">Error: {error}</p>
                </div>
            </div>
        );
    }
    
    // --- Main Render ---

    return (
        <div className="flex-1 lg:w-full mt-8">
            <div className="mt-10">
                {blogPosts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {blogPosts.map(post => (
                            <BlogCard key={post._id} post={post} />
                        ))}
                    </div>
                ) : (
                    <div className="p-8 text-center bg-white dark:bg-gray-800 rounded-xl shadow-lg">
                        <p className="text-xl text-gray-600 dark:text-gray-400">No Published blog posts found in this sub-category.</p>
                    </div>
                )}

                {/* Pagination (Demo) */}
                {blogPosts.length > 0 && (
                    <div className="flex justify-center items-center space-x-2 mt-10">
                        <button className="py-2 px-4 rounded-full border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition disabled:opacity-50" disabled>
                            &larr; Prev
                        </button>
                        <span className="py-2 px-4 rounded-full bg-red-500 text-white dark:bg-teal-400 dark:text-gray-900 font-bold">1</span>
                        <button className="py-2 px-4 rounded-full border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                            2
                        </button>
                        <button className="py-2 px-4 rounded-full border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                            Next &rarr;
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}