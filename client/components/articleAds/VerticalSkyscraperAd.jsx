"use client";
import AdPlaceholder from "./AdPlaceholder";
import React from "react";

// Slot C: 160x600 সাইজের জন্য, সাধারণত সাইডবারে ব্যবহৃত হয়।
const VerticalSkyscraperAd = () => {
    return (
        <div className="w-full my-4 flex justify-center">
            <AdPlaceholder 
                title="Slot C: Vertical Skyscraper Ad Slot" 
                width="160px" 
                height="600px" 
                className="hidden lg:flex" // শুধুমাত্র বড় স্ক্রিনে দেখানোর জন্য
            />
        </div>
    );
};

export default VerticalSkyscraperAd;