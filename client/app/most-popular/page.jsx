"use client";
import React from "react";
import { motion } from "framer-motion";
import { Heart, TrendingUp } from "lucide-react";

// app/most-popular-posts/page.jsx



const PostCard = ({ title, views, category }) => (
    <motion.div
        className="relative bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer border border-gray-100 dark:border-gray-700"
        whileHover={{ y: -5, scale: 1.02 }}
    >
        <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg flex items-center">
            <TrendingUp className="w-3 h-3 mr-1" /> RANK
        </div>
        <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-100">{title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{category}</p>
        <div className="flex items-center text-red-500 font-semibold">
            <Heart className="w-4 h-4 mr-1 fill-red-500" /> {views} Views
        </div>
    </motion.div>
);

const MostPopularPostsPage = () => {
    // Dummy Data
    const popularPosts = [
        { id: 1, title: "Next.js Performance: 10 Tips to Reduce Load Time", views: "1.2M", category: "Programming" },
        { id: 2, title: "The Ultimate Guide to Healthy Bengali Cuisine", views: "950K", category: "Food & Kitchen" },
        { id: 3, title: "2025 Fashion Trends You Can't Miss", views: "880K", category: "Fashion & Lifestyle" },
        // ... আরও পোস্ট যোগ করুন
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-8 transition-colors duration-500">
            <header className="text-center mb-12 max-w-4xl mx-auto">
                <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
                    Top Rated & Most Popular Posts
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                    Discover the posts that our community loves the most, ranked by views, shares, and engagement.
                </p>
            </header>

            <motion.div
                className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                }}
            >
                {popularPosts.map(post => (
                    <motion.div key={post.id} variants={{ hidden: { scale: 0.8 }, visible: { scale: 1 } }}>
                        <PostCard {...post} />
                    </motion.div>
                ))}
            </motion.div>
            
        </div>
    );
};

export default MostPopularPostsPage;