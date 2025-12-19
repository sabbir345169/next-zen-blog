"use client";
import AdPlaceholder from "./AdPlaceholder";
import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

// Ad Slot: Slot J: Fixed/Sticky Ad
const FixedStickyAd = ({ reShowAfterMinutes = 10 }) => {
    const STORAGE_KEY = 'sticky_ad_hidden_until';
    const [isVisible, setIsVisible] = useState(false);
    const hideAfterSeconds = 5;

    useEffect(() => {
        // 1. স্টোরেজ চেক
        const hiddenUntil = localStorage.getItem(STORAGE_KEY);
        const now = new Date().getTime();
        
        if (hiddenUntil && now < parseInt(hiddenUntil)) {
            setIsVisible(false);
            return;
        } else {
            setIsVisible(true);
            
            // 2. ৫ সেকেন্ড পর অটো-হাইড লজিক
            const autoHideTimer = setTimeout(() => {
                handleClose();
            }, hideAfterSeconds * 1000);

            return () => clearTimeout(autoHideTimer);
        }
    }, [reShowAfterMinutes]);

    const handleClose = () => {
        setIsVisible(false);
        // ১০ মিনিট পর আবার দেখানোর জন্য টাইমস্ট্যাম্প সেট করা হলো
        const reShowTime = new Date().getTime() + reShowAfterMinutes * 60 * 1000;
        localStorage.setItem(STORAGE_KEY, reShowTime.toString());
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 shadow-2xl p-2 hidden sm:block transition-all duration-500">
            <div className="container mx-auto flex justify-center items-center max-w-6xl relative">
                 <AdPlaceholder 
                    title="Slot J: Sticky Footer Ad" 
                    width="468px" 
                    height="60px" 
                    className="max-w-full"
                />
                 <button 
                    onClick={handleClose}
                    className="absolute right-0 p-1 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition -top-4 md:-top-1 right-2 md:right-0"
                    aria-label="Close Ad"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default FixedStickyAd;