"use client";
import React, { useCallback, useState } from "react";
import { Facebook, Heart, Link, Share2, Twitter } from "lucide-react";

// components/LoveAndShare.jsx

/**
 * ব্লগ পোস্টের লাইক/লাভ এবং সোশ্যাল শেয়ারিং ইন্টারঅ্যাকশন হ্যান্ডেল করে।
 * @param {Object} props
 * @param {Object} props.post - ব্লগ পোস্টের ডেটা (title, loves, commentsCount ইত্যাদি)।
 */
const LoveAndShare = ({ post }) => {
    // State for local interaction (loves)
    const [loves, setLoves] = useState(post.loves || 0);
    const [isLoved, setIsLoved] = useState(false);
    
    // লাইক/লাভ হ্যান্ডেলার
    const handleLove = useCallback(() => {
        // NOTE: In a real app, this would involve an API call (e.g., PUT /api/blog/love/:id)
        if (!isLoved) {
            setLoves(prev => prev + 1);
            setIsLoved(true);
            // API Call: increment love count
        } else {
            setLoves(prev => prev - 1);
            setIsLoved(false);
            // API Call: decrement love count
        }
    }, [isLoved]);

    // শেয়ার হ্যান্ডেলার
    const handleShare = (platform) => {
        const url = window.location.href;
        const title = post.title;

        if (platform === 'facebook') {
            window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        } else if (platform === 'twitter') {
            window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
        } else if (platform === 'copy') {
            // navigator.clipboard.writeText এর আগে নিশ্চিত করতে হবে যে এটি ব্রাউজার এনভায়রনমেন্টে চলছে
            if (navigator.clipboard) {
                navigator.clipboard.writeText(url);
                alert("Permalink copied to clipboard!");
            } else {
                 alert("Could not copy permalink. Please copy manually.");
            }
        }
        // API Call: increment share count (optional)
    };

    return (
        <section 
            className="mt-12 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-xl border-2 border-red-500/50 flex flex-col sm:flex-row items-center justify-between transition-shadow duration-300 hover:shadow-2xl"
        >
            
            {/* 1. Love Count & Button */}
            <div className="flex items-center space-x-6 mb-4 sm:mb-0">
                <button 
                    onClick={handleLove} 
                    className={`flex items-center space-x-2 p-3 rounded-full transition duration-300 transform active:scale-95 ${isLoved ? 'text-white bg-red-500 shadow-lg shadow-red-500/50' : 'text-gray-500 bg-gray-100 dark:bg-gray-700 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/50'}`}
                >
                    <Heart className={`w-6 h-6 ${isLoved ? 'fill-white' : 'fill-none'}`} />
                    <span className="font-bold">{loves} Loves</span>
                </button>
            </div>

            {/* 2. Share Actions */}
            <div className="flex items-center space-x-4">
                <span className="font-bold text-gray-700 dark:text-gray-300 flex items-center space-x-2 text-lg">
                    <Share2 className='w-5 h-5 text-red-500'/>
                    <span>Share This Post:</span>
                </span>
                
                {/* Social Share Buttons */}
                <button 
                    onClick={() => handleShare('facebook')} 
                    className="text-blue-600 hover:text-white hover:bg-blue-600 p-2 rounded-full transition transform hover:scale-110"
                    aria-label="Share on Facebook"
                >
                    <Facebook className="w-7 h-7" />
                </button>
                <button 
                    onClick={() => handleShare('twitter')} 
                    className="text-blue-400 hover:text-white hover:bg-blue-400 p-2 rounded-full transition transform hover:scale-110"
                    aria-label="Share on Twitter"
                >
                    <Twitter className="w-7 h-7" />
                </button>
                <button 
                    onClick={() => handleShare('copy')} 
                    className="text-gray-500 hover:text-white hover:bg-gray-500 p-2 rounded-full transition transform hover:scale-110"
                    aria-label="Copy Permalink"
                >
                    <Link className="w-7 h-7" />
                </button>
            </div>
        </section>
    );
};

export default LoveAndShare;