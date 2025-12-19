// File: app/affiliate-disclosure/page.jsx

"use client";
import React, { useState, useEffect } from "react"; // useEffect এবং useState যোগ করা হলো
import { motion } from "framer-motion";
import { Loader2, AlertTriangle, Link as LinkIcon, Handshake, Target, DollarSign, Heart } from "lucide-react"; // ICONS


// --- API Configuration ---
// .env ফাইল থেকে URL লোড করা
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';
const AFFILIATE_DISCLOSURE_URL = `${API_BASE_URL}/affiliate-disclosure`;
// -------------------------


// Lucide-react Icon Map (এডমিন প্যানেলের সাথে সামঞ্জস্যপূর্ণ)
const iconMap = {
    'Amazon': DollarSign,
    'Core': Handshake,
    'Link': DollarSign,
    'Integrity': Target,
    'Support': Heart,
};


// ------------------------------------------------------------------
// Helper Components
// ------------------------------------------------------------------

// সেকশনের জন্য টাইটেল কম্পোনেন্ট
const SectionTitle = ({ children, iconKey }) => {
    const IconComponent = iconMap[iconKey] || LinkIcon; // Default icon if not found
    
    return (
        <h2 className="text-3xl font-bold mt-8 mb-4 border-b pb-2 text-red-600 dark:text-red-400 flex items-center">
            <IconComponent className="w-6 h-6 mr-3 flex-shrink-0" />
            {children}
        </h2>
    );
};

// একটি সেকশন রেন্ডার করার জন্য কমন কম্পোনেন্ট
const DisclosureSection = ({ section, delay }) => {
    return (
        <motion.section
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: delay, duration: 0.5 }}
            className="mb-8"
        >
            <SectionTitle iconKey={section.iconKey}>{section.title}</SectionTitle>
            
            {/* Core Disclosure Subtitle (Summary text at the top) */}
            {section.key === 'core' && section.subtitle && (
                <div className="p-4 md:p-6 bg-red-100 dark:bg-red-900/30 rounded-xl border-l-4 border-red-500 dark:border-red-400 mb-6 shadow-md">
                    <p className="text-lg text-gray-800 dark:text-gray-200 font-semibold">{section.subtitle}</p>
                </div>
            )}
            
            {/* Main Content (for detailed sections) */}
            {section.content && (
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                    {section.content}
                </p>
            )}
        </motion.section>
    );
};


// ------------------------------------------------------------------
// Main Component
// ------------------------------------------------------------------
const AffiliateDisclosurePage = () => {
    const [disclosureData, setDisclosureData] = useState(null); 
    const [lastUpdated, setLastUpdated] = useState("Loading...");
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);

    // ১. ডাটা ফেচ করার ফাংশন (GET API কল)
    useEffect(() => {
        const fetchDisclosureData = async () => {
            setIsLoading(true);
            setFetchError(null);
            
            try {
                const response = await fetch(AFFILIATE_DISCLOSURE_URL);
                
                if (!response.ok) {
                    const errorDetails = `HTTP error! Status: ${response.status}`;
                    throw new Error(errorDetails);
                }
                
                const data = await response.json();
                
                setDisclosureData(data.sections || []);
                setLastUpdated(data.lastUpdated || "N/A");
                
            } catch (error) {
                console.error("Failed to fetch disclosure data:", error);
                setFetchError("Failed to load disclosure. Check server connection.");
                setLastUpdated("Error");
            } finally {
                setIsLoading(false);
            }
        };

        fetchDisclosureData();
    }, []);

    // --- Loading State UI ---
    if (isLoading) {
        return (
            <motion.div
                className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div className="flex items-center text-red-600 dark:text-red-400">
                    <Loader2 className="w-8 h-8 mr-3 animate-spin" />
                    <span className="text-xl font-medium dark:text-gray-300">Loading Disclosure...</span>
                </div>
            </motion.div>
        );
    }

    // --- Error State UI ---
    if (fetchError) {
        return (
            <motion.div
                className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div className="bg-red-100 dark:bg-red-900/40 p-6 rounded-xl shadow-lg border-l-4 border-red-500 text-red-800 dark:text-red-400">
                    <h2 className="text-xl font-bold flex items-center mb-2">
                        <AlertTriangle className="w-6 h-6 mr-2" />
                        Error Loading Disclosure
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300">{fetchError}</p>
                    <p className="mt-2 text-sm text-red-600 dark:text-red-300">
                        Please inform the administrator.
                    </p>
                </div>
            </motion.div>
        );
    }


    // --- Success State UI (Main Content) ---
    return (
        <motion.div
            className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-8 lg:p-12 transition-colors duration-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-6 sm:p-10 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700">
                
                {/* Header */}
                <header className="text-center mb-10">
                    <motion.h1
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2"
                    >
                        Affiliate Disclosure
                    </motion.h1>
                    <motion.p
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="text-gray-500 dark:text-gray-400 italic"
                    >
                        Last updated: {lastUpdated}
                    </motion.p>
                </header>
                
                {/* Disclosure Content Sections */}
                <div className="space-y-4">
                    {disclosureData && disclosureData.map((section, index) => (
                        <DisclosureSection 
                            key={section.key} 
                            section={section} 
                            delay={0.3 + index * 0.1} // Sequenced animation delay
                        />
                    ))}
                </div>
                
                {/* Footer Note */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + disclosureData.length * 0.1, duration: 0.5 }}
                    className="mt-10 text-center text-sm text-gray-500 dark:text-gray-400 border-t pt-4"
                >
                    <p>If you have any questions regarding this disclosure, please contact us.</p>
                </motion.div>

            </div>
        </motion.div>
    );
};

export default AffiliateDisclosurePage;