"use client";
import React, { useEffect, useState } from "react";
import SingleBlogPage from "./SingleBlogPage";
import { Loader2 } from "lucide-react";

// app/blog/[...blogSlug]/SingleBlogPageWrapper.jsx


// API Base URL (environment variable থেকে নেওয়া বা ডিফল্ট)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';

// ✅ ফিক্স: একক ব্লগ ডেটা ফেচ করার API URL-এ 'type=Blog' যোগ করা হলো
const BLOG_API_URL = (slug) => 
    `${API_BASE_URL}/content/permalink/${encodeURIComponent(slug)}?type=Blog`;

const SingleBlogPageWrapper = ({ initialBlogPermalink }) => {
    const [blogData, setBlogData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!initialBlogPermalink) {
            setIsLoading(false);
            return;
        }

        const fetchBlogData = async () => {
            const url = BLOG_API_URL(initialBlogPermalink);
            
            try {
                // ক্লায়েন্ট সাইড ফেচিং
                const response = await fetch(url, { 
                    cache: 'no-store' // ডেটা সবসময় নতুন নিতে
                });

                if (response.status === 404) {
                    setError('Content Not Found');
                    return;
                }

                if (!response.ok) {
                    throw new Error(`Failed to fetch data: ${response.statusText}`);
                }

                // আপনার API এখন সরাসরি কন্টেন্ট অবজেক্ট রিটার্ন করে
                const result = await response.json();
                
                // আপনার API রেসপন্স সফল হলে এখানে JSON ডেটা থাকবে
                if (result.title) { // সহজ চেক: যদি টাইটেল থাকে, তাহলে ডেটা ঠিক আছে
                    setBlogData(result);
                } else {
                    setError('Invalid API response structure or content data not found.');
                }

            } catch (err) {
                console.error("Client-side fetch error:", err);
                setError('Failed to load blog content due to server error.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchBlogData();
    }, [initialBlogPermalink]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="animate-spin w-8 h-8 text-indigo-600" />
                <span className="ml-3 text-lg">ব্লগ লোড হচ্ছে...</span>
            </div>
        );
    }

    if (error === 'Content Not Found' || !blogData) {
        return <div className="min-h-screen flex flex-col items-center justify-center text-2xl text-red-500">404 | ব্লগটি খুঁজে পাওয়া যায়নি।</div>;
    }

    return (
        <SingleBlogPage blogData={blogData} />
    );
};

export default SingleBlogPageWrapper;