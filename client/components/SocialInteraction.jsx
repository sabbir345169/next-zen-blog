"use client";
import React, { useCallback, useState } from "react";
import { Facebook, Heart, Link, MessageSquare, Share2, Twitter } from "lucide-react";

const SocialInteraction = ({ post }) => {
    // State for local interaction (loves, shares, comments)
    const [loves, setLoves] = useState(post.loves || 0);
    const [isLoved, setIsLoved] = useState(false);
    
    // NOTE: In a real app, this would involve an API call (e.g., PUT /api/blog/love/:id)
    const handleLove = useCallback(() => {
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

    const handleShare = (platform) => {
        const url = window.location.href;
        const title = post.title;

        if (platform === 'facebook') {
            window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        } else if (platform === 'twitter') {
            window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
        } else if (platform === 'copy') {
            navigator.clipboard.writeText(url);
            alert("Permalink copied to clipboard!");
        }
        // API Call: increment share count (optional)
    };

    return (
        <section className="mt-12 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-red-500/50 flex flex-col sm:flex-row items-center justify-between">
            
            {/* 1. Love & Comment Count */}
            <div className="flex space-x-6 mb-4 sm:mb-0">
                {/* Love Button */}
                <button 
                    onClick={handleLove} 
                    className={`flex items-center space-x-2 p-2 rounded-full transition duration-300 ${isLoved ? 'text-red-500 bg-red-100 dark:bg-red-900/50' : 'text-gray-500 hover:text-red-500'}`}
                >
                    <Heart className={`w-6 h-6 fill-current ${isLoved ? 'animate-pulse' : ''}`} />
                    <span className="font-semibold">{loves} Loves</span>
                </button>
                
                {/* Comment Link (Scrolls to comment section) */}
                <a href="#comment-form" className="flex items-center space-x-2 p-2 rounded-full text-gray-500 hover:text-blue-500 transition duration-300">
                    <MessageSquare className="w-6 h-6" />
                    <span className="font-semibold">{post.commentsCount || 0} Comments</span>
                </a>
            </div>

            {/* 2. Share Actions */}
            <div className="flex items-center space-x-4">
                <span className="font-bold text-gray-700 dark:text-gray-300 flex items-center space-x-2">
                    <Share2 className='w-5 h-5'/>
                    <span>Share:</span>
                </span>
                
                {/* Social Share Buttons */}
                <button onClick={() => handleShare('facebook')} className="text-blue-600 hover:text-blue-800 transition">
                    <Facebook className="w-7 h-7" />
                </button>
                <button onClick={() => handleShare('twitter')} className="text-blue-400 hover:text-blue-600 transition">
                    <Twitter className="w-7 h-7" />
                </button>
                <button onClick={() => handleShare('copy')} className="text-gray-500 hover:text-gray-700 transition">
                    <Link className="w-7 h-7" />
                </button>
            </div>
        </section>
    );
};

export default SocialInteraction;