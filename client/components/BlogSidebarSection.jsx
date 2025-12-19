"use client";
import React from "react";
import { Clock } from "lucide-react";
import BlogListNewsletter from "./BlogListNewsletter"; // Newsletter কম্পোনেন্ট ইম্পোর্ট করা হলো

// ডেমো পোস্ট ডেটা (BlogListLayout থেকে কপি করা হয়েছে)
const blogPosts = [
    { id: 1, title: "Louis Vuitton Launches 'Volez, Voguez, Voyagez' Exhibition", summary: "...", image: "/Assets/images/dest_hot_air_balloons.jpg", category: "FASHION", author: "Allen", date: "Oct 29, 2017", comments: 0 },
    { id: 2, title: "Subaru Unveils Viziv Performance Concept", summary: "...", image: "/Assets/images/dest_blue_bay.jpg", category: "AUTOMOBILE", author: "Allen", date: "Oct 29, 2017", comments: 0 },
    { id: 3, title: "NBA Finals React to Carmelo Anthony’s Trade Over to the Western Conference", summary: "...", image: "/Assets/images/trekker_highlight_mosque.jpg", category: "SPORTS", author: "Allen", date: "Oct 29, 2017", comments: 0 },
    { id: 4, title: "BlackBerry’s New Motion Smartphone Will Reportedly Be Arriving This Month", summary: "...", image: "/Assets/images/story_cafe_street.jpg", category: "TECHNOLOGY", author: "Allen", date: "Oct 29, 2017", comments: 0 },
    { id: 5, title: "The Best Budget-Friendly European Cities for Digital Nomads", summary: "...", image: "/Assets/images/newsletter_bg.jpg", category: "TRAVEL", author: "Allen", date: "Oct 28, 2017", comments: 3 },
];


// সাইডবারের ছোট পোস্ট কম্পোনেন্ট
const SmallPostCard = ({ post }) => (
    <div className="flex mb-4 items-start space-x-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-lg transition duration-200">
        <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden">
            <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover"
            />
        </div>
        <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 hover:text-red-500 dark:hover:text-teal-400 transition line-clamp-2">
                {post.title}
            </h4>
            <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center mt-1">
                <Clock className="w-3 h-3 mr-1" />
                {post.date}
            </span>
        </div>
    </div>
);


// মূল কম্পোনেন্ট
export default function BlogSidebarSection() {
    // ডানদিকের পপুলার পোস্টের জন্য ডেটা 
    const popularPosts = blogPosts.slice(0, 4);
    
    return (
        <div className="lg:w-1/3 space-y-8">
            
            {/* Follow Us সেকশন */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 border-b pb-2 border-red-500 dark:border-teal-400">
                    Follow Us
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Stay updated via social channels
                </p>
                <div className="flex space-x-3 text-red-500 dark:text-teal-400">
                    {/* ডেমো সোশ্যাল আইকন */}
                    <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-red-100 dark:hover:bg-teal-900 transition cursor-pointer">F</div>
                    <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-red-100 dark:hover:bg-teal-900 transition cursor-pointer">T</div>
                    <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-red-100 dark:hover:bg-teal-900 transition cursor-pointer">I</div>
                    <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-red-100 dark:hover:bg-teal-900 transition cursor-pointer">P</div>
                </div>
            </div>
            
            {/* Newsletter সেকশন (page.jsx-এ আলাদাভাবে রেন্ডার না করে সাইডবারের ভেতরেই রাখলাম) */}
            <BlogListNewsletter />

            {/* Popular Posts সেকশন */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 border-b pb-2 border-red-500 dark:border-teal-400">
                    Popular Posts
                </h3>
                <div>
                    {popularPosts.map(post => (
                        <SmallPostCard key={`pop-${post.id}`} post={post} />
                    ))}
                </div>
            </div>
        </div>
    );
}