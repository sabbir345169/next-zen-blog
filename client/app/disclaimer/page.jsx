// File: page.jsx

"use client"
import React, { useState, useEffect } from "react";

// Server API Base URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

// Animated Section Card
const DisclaimerCard = ({ title, content, icon }) => (
    <div className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg border-l-4 border-red-500 dark:border-green-400 transform hover:shadow-xl transition duration-500 hover:scale-[1.01]">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 flex items-center">
            <span className="text-3xl mr-3">{icon}</span>
            {title}
        </h3>
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">{content}</p>
    </div>
);

const DisclaimerPage = () => {
    const [sections, setSections] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDisclaimer = async () => {
            // ধরে নেওয়া হচ্ছে ডিসক্লেমার রুটটি /api/disclaimer-এ মাউন্ট করা হয়েছে
            const url = `${API_BASE_URL}/disclaimer`;
            
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error('Failed to fetch disclaimer data');
                }
                const data = await response.json();
                
                // সার্ভার থেকে পাওয়া 'sections' অ্যারেটি সেভ করা
                setSections(data.sections || []);
            } catch (err) {
                console.error("Fetch error:", err);
                setError("Could not load disclaimer. Please try again later.");
            } finally {
                setIsLoading(false);
            }
        };

        if (API_BASE_URL) {
            fetchDisclaimer();
        } else {
            console.error("NEXT_PUBLIC_API_BASE_URL is not defined.");
            setIsLoading(false);
            setError("Configuration error: API URL missing.");
        }
    }, []);

    // লোডিং স্টেট
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="text-xl text-gray-700 dark:text-gray-300">Loading Disclaimer...</div>
            </div>
        );
    }

    // এরর স্টেট
    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="text-xl text-red-500 dark:text-red-400">Error: {error}</div>
            </div>
        );
    }
    
    // মেইন কন্টেন্ট রেন্ডার
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16 transition-colors duration-700">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <header className="text-center mb-12 p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border-b-4 border-red-500 dark:border-green-400 transform hover:scale-[1.01] transition duration-500">
                    <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white leading-tight">
                        Disclaimer
                    </h1>
                    <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
                        Important information regarding the content and use of our website.
                    </p>
                </header>

                {/* Main Content (Dynamically Rendered) */}
                <section className="space-y-8">
                    {sections.map((section) => (
                        <DisclaimerCard
                            key={section.key}
                            icon={section.iconEmoji}
                            title={section.title}
                            content={section.content}
                        />
                    ))}
                </section>
                
                {/* Contact CTA */}
                <div className="mt-12 p-8 bg-red-500 dark:bg-green-500 rounded-2xl shadow-xl text-center transform hover:scale-[1.01] transition duration-500">
                    <p className="text-lg text-white font-semibold">If you have any questions regarding this disclaimer, please contact us.</p>
                    <a 
                        href="/contact" 
                        className="inline-block mt-4 px-6 py-2 bg-white text-red-500 dark:text-green-500 font-bold rounded-full shadow-lg hover:bg-gray-100 dark:hover:bg-gray-100 transform hover:scale-105 transition duration-300"
                    >
                        Contact Page
                    </a>
                </div>

            </div>
        </div>
    );
};

export default DisclaimerPage;