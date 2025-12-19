"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { ArrowRight, Loader2, Plane } from "lucide-react";

// HeroSection.jsx - ডিফল্ট ইমেজ ফলব্যাক নিশ্চিতভাবে রিমুভ করা হলো

// .env.local থেকে API Base URL ব্যবহার করা হলো
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";
const API_ENDPOINT = `${API_BASE_URL}/hero`; // আপনার Hero API পাথ

// ❌ ডিফল্ট ডেটা (defaultHeroData) সম্পূর্ণভাবে রিমুভ করা হলো

export default function HeroSection() {
    const [heroData, setHeroData] = useState(null); // ডেটা null হিসেবে শুরু হবে
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);

    // ✅ Effect: API থেকে হিরো সেকশনের ডেটা লোড করা হচ্ছে
    useEffect(() => {
        const loadHeroData = async () => {
            setIsLoading(true);
            setIsError(false); // নতুন ফেচ করার আগে error স্ট্যাটাস রিসেট করা হলো
            try {
                const response = await fetch(API_ENDPOINT);
                
                if (response.ok) {
                    const result = await response.json();
                    
                    // Admin থেকে ডেটা আসলে result.data ব্যবহার করা হবে, না আসলে null
                    setHeroData(result.data || null); 
                    setIsError(false);
                } else {
                    console.error(`Failed to fetch hero data. Status: ${response.status}`);
                    setIsError(true);
                    setHeroData(null); // API ব্যর্থ হলে heroData null থাকবে
                }
            } catch (error) {
                console.error("Network Error fetching hero data:", error.message);
                setIsError(true);
                setHeroData(null); // নেটওয়ার্ক এরর হলেও heroData null থাকবে
            } finally {
                setIsLoading(false);
            }
        };
        loadHeroData();
    }, []); 
    
    // --- কন্ডিশনাল রেন্ডারিং ---
    
    // ১. লোডিং স্ট্যাটাস হ্যান্ডেল করা
    if (isLoading) {
        return (
            <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 dark:bg-gray-900 transition-colors duration-500 min-h-[500px] flex items-center justify-center">
                <div className="flex items-center text-xl font-medium text-gray-700 dark:text-gray-300">
                    <Loader2 className="w-6 h-6 mr-3 animate-spin text-red-500 dark:text-teal-400" />
                    Loading Hero Content...
                </div>
            </section>
        );
    }

    // ২. ডেটা না থাকলে (API এরর অথবা ডেটাবেসে ডেটা না থাকলে)
    if (!heroData) {
        return (
            <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 dark:bg-gray-900 transition-colors duration-500 min-h-[500px] flex items-center justify-center">
                <div className={`text-center p-6 rounded-lg shadow-lg ${isError ? 'bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                    <Plane className="w-8 h-8 mx-auto mb-3" />
                    <h2 className="text-xl font-bold mb-1">
                        {isError ? "Error Loading Content" : "Hero Content Not Set"}
                    </h2>
                    <p className="text-sm mt-2">
                        {isError 
                            ? "Failed to connect to the server or fetch data. Showing this message instead of default images." 
                            : "Admin প্যানেল থেকে হিরো সেকশনের জন্য কোনো ডেটা সেট করা হয়নি।"}
                    </p>
                </div>
            </section>
        );
    }
    
    // ৩. ডেটা লোড হলে রেন্ডার করা
    const currentData = heroData; // heroData এখন নিশ্চিতভাবে আছে
    
    // হাইলাইট শব্দ খুঁজে বের করে আলাদা করা
    const fullHeading = currentData.mainHeading;
    const highlightWord = currentData.highlightWord;
    
    let parts = [fullHeading];
    if (highlightWord && fullHeading && fullHeading.includes(highlightWord)) {
        parts = fullHeading.split(highlightWord);
    }
    
    return (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 dark:bg-gray-900 transition-colors duration-500">
            {/* যদি Error হয় (কিন্তু আংশিক ডেটা লোড হয়েছে বা সার্ভার কানেকশন এরর হয়েছে), তবে ছোট একটি সতর্কবার্তা */}
            {isError && (
                 <div className="text-center bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 p-3 rounded-lg mb-6 text-sm">
                    ⚠️ Error loading data. Displaying currently fetched content.
                 </div>
            )}
            
            <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12">
                
                {/* বাম পাশের কন্টেন্ট */}
                <div className="lg:w-1/2">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 dark:text-gray-100 text-gray-900 leading-tight">
                        {/* ডায়নামিক হেডিং লজিক */}
                        {parts.map((part, index) => (
                            <React.Fragment key={index}> 
                                {part}
                                {index < parts.length - 1 && (
                                    <span className="text-red-500 dark:text-teal-400">
                                        {highlightWord}
                                    </span>
                                )}
                            </React.Fragment>
                        ))}
                        {/* যদি হাইলাইট লজিক কাজ না করে, তবে শুধু হেডিং দেখানো */}
                        {!highlightWord && fullHeading}
                    </h1>
                    
                    <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8">
                        {currentData.description}
                    </p>
                    <button className="flex items-center bg-red-500 dark:bg-teal-400 text-white dark:text-gray-900 font-semibold py-3 px-6 rounded-xl hover:bg-red-600 dark:hover:bg-teal-500 transition duration-300 shadow-lg shadow-red-300/50 dark:shadow-teal-400/30">
                        Start Planning Now
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </button>
                    
                    {/* ছোট প্লেন আইকন */}
                    <div className="mt-8 flex items-center space-x-4">
                        <Plane className="w-8 h-8 text-red-400 dark:text-teal-300 transform rotate-45" />
                        <span className="text-gray-500 dark:text-gray-400 text-sm">Adventure Awaits</span>
                    </div>
                </div>

                {/* ডান পাশের ইমেজ গ্যালারি - এখানে রেসপনসিভ ফিক্স করা হয়েছে */}
                <div className="lg:w-1/2 w-full relative flex justify-center lg:justify-end mt-8 lg:mt-0">
                    {/* কন্টেইনারের উচ্চতা নিশ্চিত করা হলো - ছোট স্ক্রিনের জন্যেও একটি বেস হাইট সেট করা হয়েছে */}
                    <div className="relative w-full max-w-lg h-[400px] sm:h-[480px] md:h-[500px] lg:h-[480px]"> 
                        
                        {/* মেইন ইমেজ (মাঝখানে) */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] sm:w-4/5 sm:h-4/5"> {/* ছোট স্ক্রিনের জন্য w ও h সামান্য কমানো হলো */}
                            <Image
                                // ✅ Admin থেকে ফেচ করা URL ব্যবহার: কোনো ডিফল্ট ফলব্যাক নেই
                                src={currentData.mainImage?.imageUrl} 
                                alt={currentData.mainImage?.altText || currentData.mainHeading}
                                fill 
                                sizes="(max-width: 1024px) 85vw, 40vw" // sizes আপডেট করা হয়েছে
                                style={{objectFit: 'cover'}}
                                className="rounded-3xl shadow-2xl border-4 border-white dark:border-gray-800"
                            />
                        </div>

                        {/* ছোট ইমেজ (উপরে ডানদিকে) - পজিশনিং আরও কন্ট্রোলড করা হলো */}
                        <div className="absolute top-0 right-0 w-1/4 h-1/4 z-10 translate-x-1 translate-y-1 sm:translate-x-3 sm:translate-y-3 sm:w-[30%] sm:h-[30%]">
                            <Image
                                // ✅ Admin থেকে ফেচ করা URL ব্যবহার: কোনো ডিফল্ট ফলব্যাক নেই
                                src={currentData.smallTopImage?.imageUrl}
                                alt={currentData.smallTopImage?.altText || currentData.mainHeading}
                                fill 
                                sizes="(max-width: 640px) 25vw, 30vw"
                                style={{objectFit: 'cover'}}
                                className="rounded-xl shadow-xl ring-4 ring-white dark:ring-gray-800"
                            />
                        </div>

                        {/* ছোট ইমেজ (নিচে ডানদিকে) - পজিশনিং আরও কন্ট্রোলড করা হলো */}
                        <div className="absolute bottom-0 right-0 w-1/4 h-1/4 z-10 -translate-x-1 -translate-y-1 sm:-translate-x-3 sm:-translate-y-3 sm:w-[30%] sm:h-[30%]">
                            <Image
                                // ✅ Admin থেকে ফেচ করা URL ব্যবহার: কোনো ডিফল্ট ফলব্যাক নেই
                                src={currentData.smallBottomImage?.imageUrl}
                                alt={currentData.smallBottomImage?.altText || currentData.mainHeading}
                                fill 
                                sizes="(max-width: 640px) 25vw, 30vw"
                                style={{objectFit: 'cover'}}
                                className="rounded-xl shadow-xl ring-4 ring-white dark:ring-gray-800"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}