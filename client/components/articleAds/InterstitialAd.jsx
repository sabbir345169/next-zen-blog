"use client";
import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

// Ad Slot: Slot A: Interstitial Ad
const InterstitialAd = ({ reShowAfterMinutes = 10 }) => {
    const STORAGE_KEY = 'interstitial_ad_hidden_until';
    const [isVisible, setIsVisible] = useState(false);
    const [showCloseButton, setShowCloseButton] = useState(false);
    const hideAfterSeconds = 5; // ৫ সেকেন্ড পর ক্রস বাটন দেখাবে

    useEffect(() => {
        // 1. স্টোরেজ চেক: অ্যাড দেখানোর সময় হয়েছে কিনা
        const hiddenUntil = localStorage.getItem(STORAGE_KEY);
        const now = new Date().getTime();
        
        if (hiddenUntil && now < parseInt(hiddenUntil)) {
            // সময় এখনও শেষ হয়নি, তাই অ্যাড লুকানো থাকবে
            setIsVisible(false);
            return;
        }

        // 2. অ্যাড দেখানোর টাইমার (পেজ লোডের 2 সেকেন্ড পর)
        const initialShowTimer = setTimeout(() => {
            setIsVisible(true);
        }, 2000); 
        
        // 3. ক্লোজ বাটন দেখানোর টাইমার (Initial Show + 5 সেকেন্ড পর)
        const closeButtonTimer = setTimeout(() => {
            setShowCloseButton(true);
        }, 2000 + hideAfterSeconds * 1000); 

        return () => {
            clearTimeout(initialShowTimer);
            clearTimeout(closeButtonTimer);
        };
    }, [reShowAfterMinutes]);

    // ম্যানুয়াল ক্লোজ হ্যান্ডলার
    const handleClose = () => {
        setIsVisible(false);
        // ১০ মিনিট পর আবার দেখানোর জন্য টাইমস্ট্যাম্প সেট করা হলো
        const reShowTime = new Date().getTime() + reShowAfterMinutes * 60 * 1000;
        localStorage.setItem(STORAGE_KEY, reShowTime.toString());
    };

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-6 relative max-w-xl w-full">
                
                {showCloseButton && (
                    <button 
                        onClick={handleClose}
                        className="absolute top-3 right-3 p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 transition z-50"
                        aria-label="Close Ad"
                    >
                        <X className="w-5 h-5" />
                    </button>
                )}

                <div className="text-center">
                    <p className="text-lg font-bold text-red-500 mb-4">Slot A: Interstitial Ad (Full Page)</p>
                    <div className="w-full h-[400px] bg-red-100 dark:bg-red-900 flex items-center justify-center rounded-lg">
                        <span className="text-red-500 dark:text-red-300 text-xl font-bold">
                            বিজ্ঞাপনের সম্পূর্ণ কন্টেন্ট এখানে
                            {!showCloseButton && <span className="block text-sm mt-2">(বন্ধ করার অপশন {hideAfterSeconds} সেকেন্ড পর আসবে...)</span>}
                        </span>
                    </div>
                    <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                        কন্টেন্ট আবার শুরু হবে...
                    </p>
                </div>
            </div>
        </div>
    );
};

export default InterstitialAd;