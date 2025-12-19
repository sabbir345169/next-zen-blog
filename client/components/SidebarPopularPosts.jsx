"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Clock, Loader2, TrendingUp } from "lucide-react";

// components/SidebarPopularPosts.jsx (সংশোধিত)

// --- API Configuration ---
// .env ফাইল থেকে API_BASE_URL নেওয়া হচ্ছে
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';
// API রুট যা সাবক্যাটেগরি স্ল্যাগ দিয়ে পোস্ট ফেচ করে
const POPULAR_POSTS_PUBLIC_API = `${API_BASE_URL}/popular-posts/by-slug`; 

// ফলব্যাক পাথের জন্য কনস্ট্যান্ট
const DEFAULT_IMAGE_PATH = '/Assets/images/default_blog_cover.jpg'; 

// Component to display a list item
// সার্ভার থেকে post.subcategorySlug পাওয়া যাচ্ছে, তাই subCategorySlug prop-টি অপ্রয়োজনীয়, তবে রেখে দেওয়া হলো।
const PostItem = ({ post, index }) => ( 
    
    // ডার্ক মোড সাপোর্ট যুক্ত করা হলো
    <li className="pb-3 border-b border-dashed border-gray-200 dark:border-gray-700 last:border-b-0">
        {/* ✅ ফিক্স: সঠিক URL কাঠামো ব্যবহার করা হলো: /blog/[subcategorySlug]/[blogSlug] */}
        {/* post.subcategorySlug এবং post.permalink (blogSlug) সার্ভার থেকে আসছে */}
        {/* 🚀 ফিক্স: legacyBehavior ও passHref রিমুভ করা হলো এবং <a> ট্যাগটি Link এর সাথে মার্জ করা হলো */}
        <Link 
            href={`/blog/${post.subcategorySlug || 'default-category'}/${post.permalink}`} 
            className="flex items-start space-x-3 group"
        >
            
            {/* Cover Photo */}
            {post.coverPhotoUrl && (
                <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700">
                    <img 
                        src={post.coverPhotoUrl} 
                        alt={post.title} 
                        className="w-full h-full object-cover" 
                        // ইমেজ লোড না হলে ডিফল্ট ইমেজ দেখানোর জন্য
                        onError={(e) => { 
                            e.target.onerror = null; 
                            e.target.src=DEFAULT_IMAGE_PATH; 
                        }}
                    />
                </div>
            )}
            
            <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-yellow-400 transition line-clamp-2">
                    {/* সিরিয়াল নাম্বার */}
                    <span className="text-indigo-600 dark:text-yellow-400 mr-1 text-base font-bold">
                        {index + 1}.
                    </span>
                    {post.title}
                </h4>
                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                    <Clock className="w-3 h-3 mr-1" />
                    <span>{post.readTime || '5 min'} read</span>
                </div>
            </div>
        </Link>
    </li>
);

/**
 * একটি নির্দিষ্ট সাবক্যাটেগরির জন্য সর্বাধিক জনপ্রিয় পোস্টগুলি প্রদর্শন করে।
 * @param {string} props.subCategorySlug - বর্তমান পেজের সাবক্যাটেগরি স্লাগ।
 */
const SidebarPopularPosts = ({ subCategorySlug }) => {
    const [popularPosts, setPopularPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!subCategorySlug) {
            setLoading(false);
            return;
        }

        const fetchPosts = async () => {
            setLoading(true);
            setError(null);
            try {
                // API কল: GET /api/popular-posts/by-slug/:slug
                const response = await fetch(`${POPULAR_POSTS_PUBLIC_API}/${subCategorySlug}`);
                
                if (!response.ok) {
                    throw new Error(`Failed to fetch popular posts: ${response.statusText}`);
                }
                
                const result = await response.json();

                if (result.success && result.data) {
                    setPopularPosts(result.data);
                } else {
                    setPopularPosts([]); // ডেটা না থাকলে খালি অ্যারে
                }
                
            } catch (err) {
                console.error("Fetch Popular Posts Error:", err);
                setError("Error loading popular posts.");
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
        
    }, [subCategorySlug]); // subCategorySlug পরিবর্তন হলে পুনরায় ফেচ করা হবে

    // --- Render Logic ---

    if (loading) {
        // ডার্ক মোড সাপোর্ট যুক্ত করা হলো
        return (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 text-center text-gray-500 dark:text-gray-400">
                 <Loader2 className="w-5 h-5 animate-spin mx-auto text-indigo-500 dark:text-yellow-500" />
                 <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Loading popular posts...</p>
            </div>
        );
    }
    
    if (error) {
        return (
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-xl shadow-sm border border-red-200 dark:border-red-800 text-center">
                 <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
            </div>
        );
    }
    
    // যদি কোনো পোস্ট না থাকে, তাহলে সাইডবারটি দেখানোর প্রয়োজন নেই
    if (popularPosts.length === 0) {
        return null; 
    }

    return (
        // ডার্ক মোড সাপোর্ট যুক্ত করা হলো
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 border-b pb-2 border-gray-200 dark:border-gray-700 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-red-500" /> 
                Popular Posts
            </h3>
            <ul className="space-y-4 pt-2">
                {popularPosts.map((post, index) => (
                    <PostItem 
                        key={post._id} 
                        post={post} 
                        index={index} 
                    />
                ))}
            </ul>
        </div>
    );
};

export default SidebarPopularPosts;