"use client";
import AdPlaceholder from "./AdPlaceholder";
import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

// Ad Slot: Slot F & I: In-Article Ad (কন্টেন্টের মধ্যে)
const InArticleAd = ({ slotName = "In-Article Ad Slot", reShowAfterMinutes = 5 }) => {
    const STORAGE_KEY = `inarticle_ad_hidden_until_${slotName.replace(/\s/g, '_')}`;
    const [isVisible, setIsVisible] = useState(true);
    const hideAfterSeconds = 5;

    useEffect(() => {
        // 1. স্টোরেজ চেক
        const hiddenUntil = sessionStorage.getItem(STORAGE_KEY);
        const now = new Date().getTime();
        
        if (hiddenUntil && now < parseInt(hiddenUntil)) {
            setIsVisible(false);
            return;
        } else {
            // যদি পেজ রিফ্রেশ হয় বা সময় শেষ হয়, তবে দেখাবে এবং ৫ সেকেন্ড পর অটো-ক্লোজ বাটন আসবে
            setIsVisible(true); 
            
            // 2. অটো-হাইড লজিক (৫ সেকেন্ড পর লুকিয়ে যাবে এবং টাইমস্ট্যাম্প সেভ করবে)
            const autoHideTimer = setTimeout(() => {
                handleClose();
            }, hideAfterSeconds * 1000);

            return () => clearTimeout(autoHideTimer);
        }
    }, [slotName, reShowAfterMinutes]);

    const handleClose = () => {
        setIsVisible(false);
        // ৫ মিনিট পর আবার দেখানোর জন্য টাইমস্ট্যাম্প সেট করা হলো
        const reShowTime = new Date().getTime() + reShowAfterMinutes * 60 * 1000;
        sessionStorage.setItem(STORAGE_KEY, reShowTime.toString());
    };

    if (!isVisible) {
        // অ্যাড বন্ধ থাকলে কন্টেন্টের ফ্লো ঠিক রাখার জন্য একটি ফাঁকা জায়গা (বা কন্টেন্ট)
        return (
            <div className="w-full my-8 flex justify-center text-sm text-gray-500 dark:text-gray-400 min-h-[300px]">
                {/* <p>এখানে পূর্বের কন্টেন্ট বা স্পেস রিক্লেইম করা হলো।</p> */}
            </div>
        );
    }

    return (
        <div className="w-full my-8 flex justify-center relative max-w-lg">
            <AdPlaceholder 
                title={slotName}
                width="100%" 
                height="300px" 
                className="max-w-lg" 
            />
            {/* ক্রস বাটন */}
            <button 
                onClick={handleClose}
                className="absolute top-2 right-2 p-1 rounded-full bg-black/50 text-white hover:bg-black/70 transition"
                aria-label="Close Ad"
            >
                <X className="w-4 h-4" />
            </button>
        </div>
    );
};

export default InArticleAd;