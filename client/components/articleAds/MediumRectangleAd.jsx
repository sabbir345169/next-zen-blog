"use client";
import AdPlaceholder from "./AdPlaceholder";
import React from "react";

// Slot D: 300x250 সাইজের জন্য, সাইডবার বা কন্টেন্টের মধ্যে থাকে।
const MediumRectangleAd = () => {
    return (
        <div className="w-full my-4 flex justify-center">
            <AdPlaceholder 
                title="Slot D: Medium Rectangle Ad Slot" 
                width="300px" 
                height="250px" 
            />
        </div>
    );
};

export default MediumRectangleAd;