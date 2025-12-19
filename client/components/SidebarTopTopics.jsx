"use client";
import React, { useEffect, useState } from "react";
import { Loader2, Star, XCircle } from "lucide-react";

// API Base URL (আপনার env ফাইল থেকে বা কনফিগারেশন থেকে আসবে)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";
// ✅ ক্লায়েন্ট সাইড টপ টপিক API রুট
const TOP_TOPICS_API_URL = `${API_BASE_URL}/v1/top-topics`;// Component এখন categorySlug prop হিসেবে নেবে
const SidebarTopTopics = ({ categorySlug }) => {
    // ডেটা, লোডিং এবং এরর স্টেট
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // যদি categorySlug না থাকে, তবে ডেটা ফেচ করার দরকার নেই
        if (!categorySlug) {
            setLoading(false);
            setTopics([]);
            return;
        }

        const fetchTopics = async () => {
            setLoading(true);
            setError(null);
            
            // API Call: /api/v1/top-topics?categorySlug=...
            const url = `${TOP_TOPICS_API_URL}?categorySlug=${categorySlug}`;

            try {
                const response = await fetch(url, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    }
                });
                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(data.message || "টপ টপিক ডেটা লোড ব্যর্থ।");
                }

                // API response থেকে { name, slug } অ্যারে আশা করা হচ্ছে
                setTopics(data.data || []);
            } catch (err) {
                console.error("Error fetching top topics:", err);
                setError(`ডেটা লোড ত্রুটি: ${err.message}`);
                setTopics([]);
            } finally {
                setLoading(false);
            }
        };

        fetchTopics();
    }, [categorySlug]); // categorySlug পরিবর্তন হলে পুনরায় ডেটা লোড হবে

    // লোডিং স্টেট
    if (loading) {
        return (
            <div className="p-6 rounded-lg bg-white shadow-md dark:bg-gray-800 text-center">
                <Loader2 className="w-5 h-5 animate-spin mx-auto text-indigo-600 dark:text-yellow-400" />
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">টপ টপিক লোড করা হচ্ছে...</p>
            </div>
        );
    }
    
    // কোনো টপিক না থাকলে কম্পোনেন্ট রেন্ডার না করা
    if (topics.length === 0) {
        return null; 
    }

    return (
        <div className="p-6 rounded-lg bg-white shadow-md dark:bg-gray-800 transition duration-500">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-50 mb-4 border-b pb-2 border-gray-200 dark:border-gray-700 flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ⭐ Top Topic
            </h3>
            <ul className="space-y-2">
                {topics.map((topic, index) => (
                    <li key={topic.slug || index} className="py-1 border-b border-dashed border-gray-200 dark:border-gray-700 last:border-b-0">
                        <a 
                            // ✅ সঠিক লিঙ্ক ফরম্যাট: /blog/[subcategorySlug]
                            href={`/blog/${topic.slug}`}
                            className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-yellow-400 transition duration-300 text-sm font-medium block truncate"
                        >
                            {topic.name}
                        </a>
                        {/* ✅ সংখ্যা বা কাউন্ট (count) প্রদর্শন বাদ দেওয়া হলো */}
                    </li>
                ))}
            </ul>
            {error && (
                <p className="text-xs text-red-500 dark:text-red-400 mt-4 flex items-center">
                    <XCircle className="w-3 h-3 mr-1" />{error}
                </p>
            )}
        </div>
    );
};

export default SidebarTopTopics;