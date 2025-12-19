"use client";
import React, { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";

const InterstitialAd = () => {
    const storageKey = `adDismissed-G`;
    
    // Check local storage for dismissal state
    const [isDismissed, setIsDismissed] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem(storageKey) === 'true';
        }
        return false;
    });
    
    // Local state to control visibility after the initial delay
    const [isVisible, setIsVisible] = useState(false);

    const handleDismiss = useCallback(() => {
        setIsDismissed(true);
        setIsVisible(false);
        if (typeof window !== 'undefined') {
            localStorage.setItem(storageKey, 'true');
        }
    }, [storageKey]);

    useEffect(() => {
        // Demo: Show interstitial 3 seconds after page load
        if (!isDismissed) {
            const timer = setTimeout(() => {
                setIsVisible(true);
            }, 3000); 
            return () => clearTimeout(timer);
        }
    }, [isDismissed]);
    
    if (isDismissed || !isVisible) return null; 

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm transition-opacity duration-300">
            <div className="relative p-8 w-11/12 max-w-lg bg-white dark:bg-gray-800 rounded-xl shadow-2xl border-4 border-red-600 transform scale-100 animate-in fade-in zoom-in-50">
                <button 
                    onClick={handleDismiss} 
                    className="absolute top-3 right-3 p-1 bg-red-600 hover:bg-red-700 text-white rounded-full transition"
                    aria-label="Close Interstitial Ad"
                >
                    <X className="w-6 h-6" />
                </button>
                <h2 className="text-3xl font-extrabold text-red-600 mb-4">
                    SLOT G: Interstitial Ad!
                </h2>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                    🚨 Limited Time Offer! Get 50% OFF all Premium Content.
                </p>
                <button
                    onClick={handleDismiss} // Add network click action here
                    className="w-full py-3 bg-red-500 text-white font-bold text-lg rounded-lg hover:bg-red-600 transition duration-300 shadow-md"
                >
                    Claim Your Discount Now!
                </button>
            </div>
        </div>
    );
};

export default InterstitialAd;