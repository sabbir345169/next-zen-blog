"use client";
import AdPlaceholder from "./AdPlaceholder";
import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

// Large Rectangle Ad (Slot G): নির্দিষ্ট সময় পর হাইড হবে।
const LargeRectangleAd = ({ hideAfter = 5, reShowAfter = 5 * 60 * 1000 }) => {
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
            <div className="w-full my-6 flex justify-center text-sm text-gray-500 dark:text-gray-400">
                <p>এখানে পূর্বের কন্টেন্ট বা স্পেস রিক্লেইম করা হলো।</p>
            </div>
        );
    }

    return (
        <div className="w-full my-6 flex justify-center relative">
            <AdPlaceholder 
                title="Slot G: Large Rectangle Ad Slot" 
                width="336px" 
                height="280px" 
            />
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

export default LargeRectangleAd;