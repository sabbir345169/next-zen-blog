"use client";
import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

// ✅ FIX 1: Shob icons standard Lucide export naam diye import kora holo
// Whatsapp, Pinterest er poriborte standard icon use kora holo jate undefined error na ashe.
import { 
    Facebook, Heart, Link as LinkIcon, MessageCircle, Share2, X, 
    MessageSquare, // Whatsapp-er poriborte MessageSquare use kora holo (ekta generic share icon)
    Image as PinterestIcon // Pinterest-er poriborte Image icon use kora holo (aliasing kora holo)
} from "lucide-react"; 

// Utility for handling social interaction (Like, Share, Comment Count)
const SocialInteraction = ({ 
    initialLoves = 0, 
    articlePermalink, // Article unique identifier
    initialCommentsCount = 0,
    initialApprovedComments = [], 
}) => {
    // 1. State Management
    const [loves, setLoves] = useState(initialLoves);
    const [isLoved, setIsLoved] = useState(false); 
    // ✅ NEW STATE: Sharing dropdown control
    const [isSharing, setIsSharing] = useState(false); 
    const [approvedComments, setApprovedComments] = useState(initialApprovedComments);

    // API Configuration
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
    
    // ✅ NEW VARIABLES for Sharing
    const articleUrl = typeof window !== 'undefined' ? window.location.href : ''; 
    const articleTitle = typeof document !== 'undefined' ? document.title : 'Check out this article!';
    const encodedUrl = encodeURIComponent(articleUrl);
    const encodedTitle = encodeURIComponent(articleTitle);


    // --- Core Logic (handleLove is 100% untouched as requested) ---

    // handleLove function
    const handleLove = useCallback(async () => {
        if (!API_BASE_URL || !articlePermalink) {
            toast.error("Configuration error. Cannot submit love.");
            return;
        }

        if (isLoved) {
            toast.success("Already loved this article!");
            return;
        }

        const url = `${API_BASE_URL}/article/love/${articlePermalink}`;
        
        try {
            const response = await axios.patch(url);

            if (response.data.success) {
                setLoves(prevLoves => prevLoves + 1);
                setIsLoved(true); 
                toast.success("Love submitted successfully! ❤️");
            } else {
                toast.error(response.data.message || "Failed to submit love.");
            }
        } catch (error) {
            console.error("Error loving article:", error);
            toast.error("An error occurred while submitting love.");
        }
    }, [API_BASE_URL, articlePermalink, isLoved]);

    // addCommentToUI function
    const addCommentToUI = useCallback((newCommentData) => {
        const newComment = { ...newCommentData, isApproved: true };
        setApprovedComments(prevComments => [newComment, ...prevComments]);
    }, []);

    // Session/Local Storage check for love status
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const loveStatus = localStorage.getItem(`loved_article_${articlePermalink}`);
            if (loveStatus === 'true') {
                setIsLoved(true);
            }
        }
    }, [articlePermalink]);

    useEffect(() => {
        if (typeof window !== 'undefined' && articlePermalink) {
            localStorage.setItem(`loved_article_${articlePermalink}`, isLoved.toString());
        }
    }, [isLoved, articlePermalink]);


    // ✅ NEW: Share Logic and Links (100% same logic)
    const shareLinks = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedTitle}`,
        // Whatsapp link-ti same thakbe, shudhu icon change hobe
        whatsapp: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
        twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`, 
        pinterest: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`,
    };

    const openShareWindow = (url) => {
        window.open(url, 'Share', 'width=600,height=400');
        setIsSharing(false); 
    };

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(articleUrl);
            toast.success("Link copied to clipboard!"); 
            setIsSharing(false);
        } catch (err) {
            toast.error("Failed to copy link.");
            console.error('Failed to copy: ', err);
        }
    };
    
    // --- Rendering ---
    
    return (
        <div className="flex items-center space-x-4 mb-4 relative">
            
            {/* 1. Love/Like Button (Original Code) */}
            <button
                onClick={handleLove} 
                className="flex items-center space-x-1 text-gray-600 dark:text-gray-400 hover:text-red-500 transition duration-150"
            >
                <Heart className={`w-5 h-5 ${isLoved ? 'fill-red-500 text-red-500' : 'text-gray-500'}`} />
                <span className="text-sm font-medium">{loves}</span>
            </button>

            {/* 2. Comment Count (Original Code) */}
            <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                <MessageCircle className="w-5 h-5 text-gray-500" />
                <span className="text-sm font-medium">{approvedComments.length}</span>
            </div>

            {/* 3. ✅ NEW: Share Button and Dropdown (Fixed Icons) */}
            <div className="relative">
                {/* Share Toggle Button */}
                <button
                    onClick={() => setIsSharing(!isSharing)}
                    className="flex items-center space-x-1 text-gray-600 dark:text-gray-400 hover:text-red-500 transition duration-150 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                    aria-expanded={isSharing}
                >
                    <Share2 className="w-5 h-5 text-gray-500" />
                </button>

                {/* Dropdown Menu */}
                {isSharing && (
                    <div className="absolute z-10 top-full mt-2 w-40 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 right-0">
                        <div className="py-1">
                            {/* Facebook */}
                            <button
                                onClick={() => openShareWindow(shareLinks.facebook)}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                            >
                                <Facebook className="w-4 h-4 text-blue-600" />
                                <span>Facebook</span>
                            </button>
                            
                            {/* WhatsApp (Line 163 fixed by using MessageSquare) */}
                            <button
                                onClick={() => openShareWindow(shareLinks.whatsapp)}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                            >
                                <MessageSquare className="w-4 h-4 text-green-500" />
                                <span>WhatsApp</span>
                            </button>

                            {/* Twitter (Using X icon) */}
                            <button
                                onClick={() => openShareWindow(shareLinks.twitter)}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                            >
                                <X className="w-4 h-4 text-gray-900 dark:text-white" />
                                <span>Twitter/X</span>
                            </button>

                            {/* Pinterest (Using aliased Image icon) */}
                            <button
                                onClick={() => openShareWindow(shareLinks.pinterest)}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                            >
                                <PinterestIcon className="w-4 h-4 text-red-700" />
                                <span>Pinterest</span>
                            </button>

                            {/* Copy Link */}
                            <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                            <button
                                onClick={copyLink}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                            >
                                <LinkIcon className="w-4 h-4 text-gray-500" />
                                <span>Copy Link</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
            
        </div>
    );
};

export default SocialInteraction;