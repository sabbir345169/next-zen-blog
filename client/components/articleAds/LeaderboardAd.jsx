"use client";
import AdPlaceholder from "./AdPlaceholder";
import React from "react";

// 728x90 বা 970x90 সাইজের জন্য, সাধারণত কন্টেন্টের উপরে বা নিচে থাকে।
const LeaderboardAd = () => {
    return (
        <div className="w-full my-6 flex justify-center">
            <AdPlaceholder 
                title="Slot B: Leaderboard Ad Slot" 
                width="728px" 
                height="90px" 
                className="max-w-full hidden md:flex" // Desktop
            />
            <AdPlaceholder 
                title="Mobile Banner Ad (B)" 
                width="320px" 
                height="50px" 
                className="md:hidden" // Mobile
            />
        </div>
    );
};

export default LeaderboardAd;