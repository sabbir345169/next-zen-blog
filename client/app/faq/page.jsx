"use client";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";

import { 
    BookOpen, Cloud, DollarSign, MessageCircle, Minus, Plus, Settings, User, 
    Briefcase, Code, Cpu, Globe, Loader2, AlertTriangle 
} from "lucide-react";

// Lucide Icon Mapping (সার্ভার থেকে আসা iconName-এর সাথে Lucide কম্পোনেন্ট ম্যাপিং)
const IconMap = {
    BookOpen, User, DollarSign, Settings, Briefcase, Code, Cpu, Globe, Cloud
};

const getIconComponent = (iconName) => {
    // case-insensitive match (optional but robust)
    const normalizedName = iconName ? iconName.charAt(0).toUpperCase() + iconName.slice(1) : 'BookOpen';
    const Icon = IconMap[normalizedName] || BookOpen;
    return Icon;
};


// FAQ Item Component (Accordion)
const FaqItem = ({ question, answer, defaultOpen = false, icon: Icon }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div 
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg transition-all duration-500 ease-in-out border border-gray-200 dark:border-gray-700 transform hover:shadow-2xl hover:border-red-500 dark:hover:border-green-400"
        >
            <button
                className="w-full flex justify-between items-center p-5 md:p-6 text-left focus:outline-none transition duration-300"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex items-center">
                    {/* Dynamic Icon */}
                    <Icon className="w-5 h-5 md:w-6 md:h-6 mr-3 text-red-600 dark:text-green-400 flex-shrink-0" /> 
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white">
                        {question}
                    </h3>
                </div>
                {isOpen ? (
                    <Minus className="w-6 h-6 text-gray-500" />
                ) : (
                    <Plus className="w-6 h-6 text-gray-500" />
                )}
            </button>
            <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 opacity-100 p-5 md:p-6 pt-0' : 'max-h-0 opacity-0'}`}
            >
                <p className="text-base text-gray-700 dark:text-gray-300 border-t border-gray-100 dark:border-gray-700 pt-5">{answer}</p>
            </div>
        </div>
    );
};


// Main FAQ Page Component (API Integration)
const FaqPage = () => {
    // API URL .env.local বা .env থেকে নেওয়া
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
    const API_URL = `${API_BASE_URL}/faq`;

    const [faqData, setFaqData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // 1. API Fetch Logic (GET)
    const fetchFaqData = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        if (!API_BASE_URL) {
            setError("Configuration Error: API Base URL is missing. Check your .env.local file.");
            setIsLoading(false);
            return;
        }

        try {
            // GET request to fetch FAQ data
            const response = await fetch(API_URL);
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ message: 'Server error' }));
                throw new Error(errorData.message || `Failed to fetch FAQ data with status: ${response.status}`);
            }

            const data = await response.json();
            // ডাটাবেস থেকে আসা data.data অ্যারে সেট করা
            setFaqData(data.data || []); 
        } catch (err) {
            setError(`Failed to load FAQ. Error: ${err.message}`);
            setFaqData([]); 
        } finally {
            setIsLoading(false);
        }
    }, [API_URL, API_BASE_URL]);

    useEffect(() => {
        fetchFaqData();
    }, [fetchFaqData]);


    // UI Rendering
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16 transition-colors duration-700">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <header className="text-center mb-12 p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border-b-4 border-red-500 dark:border-green-400 transform transition duration-500">
                    <BookOpen className="w-12 h-12 mx-auto text-red-600 dark:text-green-400 mb-4" />
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-2">
                        Frequently Asked Questions
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        Find answers to the most common questions about our platform and services.
                    </p>
                </header>
                
                {/* Loading and Error States */}
                {isLoading && (
                    <div className="text-center p-12 bg-white dark:bg-gray-800 rounded-xl text-gray-600 dark:text-gray-400 flex items-center justify-center space-x-2">
                        <Loader2 className="w-6 h-6 animate-spin" />
                        <p>Loading the latest FAQs...</p>
                    </div>
                )}

                {error && (
                    <div className="p-4 rounded-lg flex items-center bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 my-4">
                        <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0" />
                        <p className="text-sm font-medium">{error}</p>
                    </div>
                )}

                {!isLoading && faqData.length === 0 && !error && (
                    <div className="text-center p-12 bg-white dark:bg-gray-800 rounded-xl text-gray-600 dark:text-gray-400">
                        <AlertTriangle className="w-6 h-6 mx-auto mb-3 text-yellow-500" />
                        No FAQ categories found on the server.
                    </div>
                )}
                
                {/* FAQ Categories Section (Dynamic Content) */}
                <section className="space-y-12">
                    {faqData.map((category, index) => {
                        // Dynamic Icon Component
                        const CategoryIcon = getIconComponent(category.icon); 
                        
                        return (
                            <div key={category._id || index} className="space-y-6">
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                                    <CategoryIcon className="w-8 h-8 mr-3 text-red-600 dark:text-green-400" />
                                    {category.category}
                                </h2>
                                <div className="space-y-4">
                                    {category.items.map((item, itemIndex) => (
                                        <FaqItem
                                            key={item._id || itemIndex}
                                            question={item.q}
                                            answer={item.a}
                                            icon={CategoryIcon} // Re-using the category icon for items
                                            defaultOpen={itemIndex === 0 && index === 0}
                                        />
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </section>
                
                {/* Contact CTA */}
                <div className="mt-16 text-center p-8 bg-red-100 dark:bg-green-900/30 rounded-2xl shadow-inner border border-red-300 dark:border-green-700 transition duration-500">
                    <h3 className="text-3xl font-bold text-red-700 dark:text-green-400 mb-3">Still need help?</h3>
                    <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                        If your question wasn't answered here, feel free to contact our support team directly.
                    </p>
                    <Link 
                        href="/contact"
                        className="inline-flex items-center px-8 py-3 bg-red-600 text-white font-bold rounded-full shadow-lg transition duration-300 transform hover:scale-105 hover:bg-red-700 dark:bg-green-500 dark:hover:bg-green-600 dark:text-gray-900"
                    >
                        Send us a message
                        <MessageCircle className="w-5 h-5 ml-2" />
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default FaqPage;