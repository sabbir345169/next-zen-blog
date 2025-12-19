"use client";
import React from "react";

// Slot H: Matched Content Ad: অন্যান্য আর্টিকেলের সাথে অ্যাড দেখায়।
const MatchedContentAd = () => {
    return (
        <div className="w-full my-8 p-5 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-inner border border-red-200 dark:border-red-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 border-b pb-2 border-red-300 dark:border-red-600">
                আপনার আগ্রহের অন্যান্য আর্টিকেল
            </h3>
            <div className="space-y-4">
                {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center space-x-3 cursor-pointer hover:bg-red-50 dark:hover:bg-gray-700 p-2 rounded-lg transition">
                        <div className="w-16 h-16 bg-red-200 dark:bg-red-900 rounded-md flex-shrink-0"></div>
                        <div>
                            <p className="text-sm font-semibold text-red-500 dark:text-red-400">Sponsored Link</p>
                            <p className="text-gray-900 dark:text-white font-medium">সেরা ১০টি সফটওয়্যার যা আপনার কাজ সহজ করবে</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="text-xs text-right mt-3 text-gray-500 dark:text-gray-400">Slot H: Matched Content Ad</div>
        </div>
    );
};

export default MatchedContentAd;