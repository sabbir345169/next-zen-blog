"use client";
import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

// Native In-Feed Ad (Slot E): নির্দিষ্ট সময় পর হাইড হবে।
const NativeInFeedAd = ({ hideAfter = 5, reShowAfter = 5 * 60 * 1000 }) => {
    const [isVisible, setIsVisible] = useState(true);
    const [forceHide, setForceHide] = useState(false);

    useEffect(() => {
        if (!isVisible || forceHide) return;

        const timer = setTimeout(() => {
            setIsVisible(false); 
            const reShowTimer = setTimeout(() => {
                setIsVisible(true);
                setForceHide(false);
            }, reShowAfter); 

            return () => clearTimeout(reShowTimer);
        }, hideAfter * 1000);

        return () => clearTimeout(timer);
    }, [isVisible, hideAfter, reShowAfter, forceHide]);

    const handleClose = () => {
        setIsVisible(false);
        setForceHide(true);
        const reShowTimer = setTimeout(() => {
            setIsVisible(true);
            setForceHide(false);
        }, reShowAfter);
        return () => clearTimeout(reShowTimer);
    };

    if (!isVisible || forceHide) {
        return (
            <div className="w-full my-8 flex justify-center text-sm text-gray-500 dark:text-gray-400">
                <p>এখানে পূর্বের কন্টেন্ট বা স্পেস রিক্লেইম করা হলো।</p>
            </div>
        );
    }

    return (
        <div className="w-full my-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-lg flex flex-col md:flex-row items-start transition-colors duration-500 relative">
            {/* ক্রস বাটন */}
            <button 
                onClick={handleClose}
                className="absolute top-2 right-2 p-1 rounded-full bg-gray-300 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-400 dark:hover:bg-gray-600 transition z-10"
                aria-label="Close Ad"
            >
                <X className="w-4 h-4" />
            </button>
            {/* Ad Content */}
            <div className="md:w-1/4 mb-4 md:mb-0 md:mr-4">
                <div className="w-full h-24 bg-red-100 dark:bg-red-900 flex items-center justify-center rounded-lg">
                    <span className="text-red-500 dark:text-red-300 font-semibold text-sm">Image Ad</span>
                </div>
            </div>
            <div className="md:w-3/4">
                <p className="text-xs font-semibold text-red-500 dark:text-red-400 mb-1">Sponsored</p>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    আপনার ব্যবসার জন্য শ্রেষ্ঠ মার্কেটিং সমাধান
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                    বিশেষজ্ঞদের দ্বারা প্রমাণিত নতুন কৌশলগুলি জানুন।
                </p>
                <a href="#" className="text-red-500 hover:text-red-600 font-medium text-sm transition">
                    আরো দেখুন →
                </a>
            </div>
        </div>
    );
};

export default NativeInFeedAd;