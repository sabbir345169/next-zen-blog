"use client";
import React from "react";

// বিজ্ঞাপন স্লটের জন্য একটি ভিজ্যুয়াল প্লেসহোল্ডার কম্পোনেন্ট।
// এখানে আসল বিজ্ঞাপন (যেমন AdSense) কোড বসবে।
const AdPlaceholder = ({ title, width, height, className = '' }) => {
    return (
        <div 
            className={`flex flex-col items-center justify-center border-4 border-dashed border-red-400 bg-red-50 dark:bg-gray-700 dark:border-red-600 text-red-700 dark:text-red-400 font-mono text-center transition-all duration-300 ${className}`}
            style={{ width: width, height: height }}
        >
            <p className="font-bold text-lg md:text-xl leading-snug">
                {title}
            </p>
            <p className="text-sm mt-1">
                ({width} x {height})
            </p>
        </div>
    );
};

export default AdPlaceholder;