"use client";
import React, { useEffect, useState } from "react";
import { Loader } from "lucide-react";

// useState, useEffect, এবং Loader import করা হলো

// --- Fallback/Empty Data Structure ---
// API থেকে ডেটা না পাওয়া গেলে এই খালি কাঠামোটি ব্যবহার করা হবে
const emptyData = {
    headerTitle: "Blog-App",
    headerSubtitle: "Loading...",
    mission: "Please check your server connection.",
    vision: "Please check your server connection.",
    coreValues: [],
    teamMembers: []
};

// Team Member Card Component
const TeamCard = ({ name, title, bio, image, delay }) => (
    <div 
        className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-500 ease-in-out border-t-4 border-red-500 dark:border-green-400`}
        // Custom animation style for staggered entrance
        style={{ animation: `fadeInUp 1s ease-out ${delay}s both` }}
    >
        {/* Placeholder Image */}
        <div className="w-24 h-24 mx-auto rounded-full bg-gray-300 dark:bg-gray-600 mb-4 overflow-hidden flex items-center justify-center">
             <span className="text-3xl text-gray-700 dark:text-gray-300">👨‍💻</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{name}</h3>
        <p className="text-sm font-medium text-red-500 dark:text-green-400 mb-3">{title}</p>
        <p className="text-gray-600 dark:text-gray-400 text-sm">{bio}</p>
    </div>
);

// Animated Heading Component
const AnimatedHeading = ({ children }) => (
    <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-12 text-gray-900 dark:text-white relative 
                   before:content-[''] before:absolute before:-bottom-3 before:left-1/2 before:-translate-x-1/2 before:w-16 before:h-1 before:bg-red-500 dark:before:bg-green-400 before:rounded-full 
                   transform hover:scale-105 transition-transform duration-500">
        {children}
    </h2>
);

const AboutUsPage = () => {
    // API URL তৈরি
    const ABOUT_API_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL}/about`;

    // State
    const [data, setData] = useState(emptyData);
    const [isLoading, setIsLoading] = useState(true);

    // --- Data Fetcher (GET) ---
    const fetchAboutData = async () => {
        setIsLoading(true);
        try {
            const response = await fetch(ABOUT_API_URL);
            const result = await response.json();

            if (response.ok && result.success && result.data) {
                
                // ডেটা ফেচ করে state আপডেট করা হলো
                const fetchedData = {
                    ...result.data,
                    // নিশ্চিত করা হলো যে teamMembers একটি array এবং সেটির structure ঠিক আছে
                    teamMembers: (result.data.teamMembers || []).map((member, index) => ({
                        // id ক্লায়েন্ট-সাইড keying-এর জন্য দরকার
                        id: member._id || Date.now() + index, 
                        name: member.name || "N/A",
                        title: member.title || "N/A",
                        bio: member.bio || "No bio available"
                    }))
                };
                setData(fetchedData);
                console.log("Successfully fetched public About Us data:", fetchedData);

            } else {
                // সার্ভারে ডেটা না থাকলে বা অন্য এরর হলে emptyData ব্যবহার করা হবে।
                setData(emptyData);
                console.error("Failed to fetch About Us data. Status:", response.status, result.message);
            }
        } catch (error) {
            console.error("Error fetching public data:", error);
            setData(emptyData); // এরর হলে খালি ডেটা
        } finally {
            setIsLoading(false);
        }
    };


    useEffect(() => {
        fetchAboutData();
    }, []);
    
    // লোডিং স্টেট
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 transition-colors duration-700">
                <Loader className="animate-spin text-red-500 dark:text-green-400 w-8 h-8" />
                <p className="ml-3 text-red-500 dark:text-green-400">Loading Content...</p>
            </div>
        );
    }
    
    // --- RENDER PUBLIC UI ---
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16 transition-colors duration-700">
            {/* Define Keyframe for animation */}
            <style jsx global>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header Section (using fetched data) */}
                <header 
                    className="text-center mb-16 p-8 bg-red-100 dark:bg-gray-800 rounded-2xl shadow-xl border-b-4 border-red-500 dark:border-green-400"
                    style={{ animation: 'fadeInUp 1s ease-out 0s both' }}
                >
                    <p className="text-lg font-semibold text-red-500 dark:text-green-400 mb-2">{data.headerSubtitle}</p>
                    <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white leading-tight">
                        {data.headerTitle}
                    </h1>
                </header>

                {/* Mission & Vision Section (using fetched data) */}
                <section className="mb-20">
                    <AnimatedHeading>Our Mission & Vision</AnimatedHeading>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        
                        {/* Mission */}
                        <div 
                            className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg transition duration-500 hover:shadow-red-300/50 dark:hover:shadow-green-300/50 hover:border-l-4 hover:border-red-500 dark:hover:border-green-400"
                            style={{ animation: 'fadeInUp 1s ease-out 0.3s both' }}
                        >
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Our Mission</h3>
                            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                                {data.mission}
                            </p>
                        </div>

                        {/* Vision */}
                        <div 
                            className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg transition duration-500 hover:shadow-red-300/50 dark:hover:shadow-green-400/50 hover:border-l-4 hover:border-red-500 dark:hover:border-green-400"
                            style={{ animation: 'fadeInUp 1s ease-out 0.6s both' }}
                        >
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Our Vision</h3>
                            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                                {data.vision}
                            </p>
                        </div>
                    </div>
                </section>

                {/* Core Values Section (using fetched data) */}
                <section className="mb-20">
                    <AnimatedHeading>Core Values</AnimatedHeading>
                    <div className="flex flex-wrap justify-center gap-6">
                        {data.coreValues.map((value, index) => (
                            <div 
                                key={index}
                                className="p-4 bg-white dark:bg-gray-700 rounded-full text-center shadow-md transform hover:bg-red-500 hover:text-white dark:hover:bg-green-400 dark:hover:text-gray-900 transition-all duration-300 cursor-pointer"
                                style={{ animation: `fadeInUp 1s ease-out ${0.2 + index * 0.15}s both` }}
                            >
                                <span className="text-lg font-semibold">{value}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Team Section (using fetched data) */}
                <section className="mb-20">
                    <AnimatedHeading>Meet The Team</AnimatedHeading>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {data.teamMembers.map((member, index) => (
                            <TeamCard 
                                key={member.id} // MongoDB _id বা ক্লায়েন্ট id ব্যবহার করা হলো
                                name={member.name} 
                                title={member.title} 
                                bio={member.bio}
                                delay={0.2 + index * 0.2} // Staggered delay
                            />
                        ))}
                    </div>
                </section>
                
                {/* CTA Section */}
                <section className="text-center p-12 bg-red-500 dark:bg-green-500 rounded-2xl shadow-xl transform hover:scale-[1.01] transition-all duration-500">
                    <h3 className="text-3xl font-bold text-white mb-4">Join Our Journey!</h3>
                    <p className="text-lg text-white mb-6">We believe every voice matters. If you have any questions or suggestions about our content, please let us know.</p>
                    <a 
                        href="/contact" 
                        className="inline-block px-8 py-3 bg-white text-red-500 dark:text-green-500 font-bold rounded-full text-lg shadow-lg hover:bg-gray-100 dark:hover:bg-gray-100 transform hover:scale-105 transition duration-300"
                    >
                        Contact Us
                    </a>
                </section>

            </div>
        </div>
    );
};

export default AboutUsPage;