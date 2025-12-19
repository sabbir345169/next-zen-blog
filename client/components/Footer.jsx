"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Facebook, Instagram, Linkedin, Loader2, Mail, Twitter, Youtube } from "lucide-react";

// components/Footer.jsx (Final Corrected Code with 5-Column Fixed Layout)



// API Base URL environment variable থেকে নেওয়া
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL; 
const MENU_API_URL = `${API_BASE_URL}/footer-menu`; 
const SOCIAL_API_URL = `${API_BASE_URL}/social-links`; 
const COPYRIGHT_API_URL = `${API_BASE_URL}/copyright`; 
const SUBSCRIBE_API_URL = `${API_BASE_URL}/v1/subscribe`; 

// ডার্ক মোড এবং অন্যান্য ক্লাস সংজ্ঞা
const linkClasses = "transition duration-300 hover:text-red-600 dark:hover:text-green-400 px-2 py-1 rounded block";
const titleClasses = "text-lg font-bold mb-5 border-b-2 border-red-600 dark:border-green-400 pb-1 text-black dark:text-dark-text";


// API ডেটা-কে কলাম শিরোনাম অনুযায়ী গ্রুপ করার ফাংশন
const groupLinksByColumn = (links) => {
    // এই ফাংশনটি API থেকে আসা ডেটাকে columnTitle অনুযায়ী গ্রুপ করে
    return links.reduce((acc, link) => {
        const title = link.columnTitle; 
        if (!acc[title]) {
            acc[title] = [];
        }
        acc[title].push(link);
        return acc;
    }, {});
};

// IconCode কে Lucide Component-এ ম্যাপিং করার অবজেক্ট
const SocialIconMap = {
    Twitter: Twitter,
    Linkedin: Linkedin,
    Facebook: Facebook, 
    Instagram: Instagram,
    Youtube: Youtube,
    // Add other icons as needed
};


const Footer = () => {
    // Data States
    const [groupedLinks, setGroupedLinks] = useState({});
    const [socialLinks, setSocialLinks] = useState([]);
    const [copyrightText, setCopyrightText] = useState(""); 
    
    // Subscriber Form States
    const [email, setEmail] = useState("");
    const [isSubscribing, setIsSubscribing] = useState(false);
    const [subscribeMessage, setSubscribeMessage] = useState({ text: "", type: "" }); // type: 'success' | 'error'
    
    // Loading State
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- Data Fetching ---
    useEffect(() => {
        const fetchFooterData = async () => {
            const currentYear = new Date().getFullYear();
            
            try {
                const results = await Promise.all([
                    axios.get(MENU_API_URL).catch(e => { console.error("Menu API error:", e.message); return { data: [] }; }),
                    axios.get(SOCIAL_API_URL).catch(e => { console.error("Social API error:", e.message); return { data: [] }; }),
                    axios.get(COPYRIGHT_API_URL).catch(e => { console.error("Copyright API error:", e.message); return { data: {} }; }),
                ]);

                // Menu Links
                const links = Array.isArray(results[0].data) ? results[0].data : [];
                setGroupedLinks(groupLinksByColumn(links));
                
                // Social Links
                const socialData = Array.isArray(results[1].data) ? results[1].data : [];
                setSocialLinks(socialData);
                
                // Copyright Text
                let fetchedText = results[2].data?.text;
                
                if (!fetchedText) {
                    fetchedText = `© {currentYear} Blog-App. All rights reserved.`; 
                }
                
                fetchedText = fetchedText.replace('{currentYear}', currentYear);
                setCopyrightText(fetchedText);

                setLoading(false);
            } catch (err) {
                console.error("Critical error fetching footer data:", err);
                setError("Failed to load footer data. Please check all API endpoints.");
                setCopyrightText(`© ${currentYear} Blog-App. All rights reserved.`); 
                setLoading(false);
            }
        };

        fetchFooterData();
    }, []);

    // --- Subscription Handler ---
    const handleSubscribe = async (e) => {
        e.preventDefault();
        setSubscribeMessage({ text: "", type: "" });
        
        if (!email || !email.includes('@')) {
            setSubscribeMessage({ text: "Please enter a valid email address.", type: "error" });
            return;
        }

        setIsSubscribing(true);

        try {
            const response = await axios.post(SUBSCRIBE_API_URL, { email });
            
            setSubscribeMessage({ text: response.data.message || "Successfully subscribed! Thank you.", type: "success" });
            setEmail(""); // সফল হলে ইনপুট ফিল্ড খালি করা
        } catch (err) {
            const errorMessage = err.response?.data?.message || "Subscription failed. Please try again.";
            setSubscribeMessage({ text: errorMessage, type: "error" });
        } finally {
            setIsSubscribing(false);
            setTimeout(() => setSubscribeMessage({ text: "", type: "" }), 5000); 
        }
    };
    // --------------------------------

    if (loading) {
        return (
            <footer className="bg-gray-100 dark:bg-dark-background border-t border-gray-300 dark:border-gray-700 mt-20 py-16 transition-colors duration-500 shadow-inner">
                 <div className="max-w-7xl mx-auto px-5 md:px-12 lg:px-20 text-center text-gray-500 dark:text-gray-400">
                    <Loader2 className="w-6 h-6 animate-spin inline-block mr-2" /> Loading Footer...
                 </div>
            </footer>
        );
    }
    
    const dynamicColumns = Object.entries(groupedLinks); 

    return (
        <footer className="bg-gray-100 dark:bg-dark-background border-t border-gray-300 dark:border-gray-700 mt-20 py-16 transition-colors duration-500 shadow-inner">
            <div className="max-w-7xl mx-auto px-5 md:px-12 lg:px-20">
                
                {/* 🔥 Fixed 5-Column Grid Layout 🔥 */}
                {dynamicColumns.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-8 mb-10">
                        {/* 5টি কলামের বেশি ডেটা থাকলে অতিরিক্ত কলামগুলি বাদ যাবে */}
                        {dynamicColumns.slice(0, 5).map(([title, links]) => (
                            <div key={title}>
                                <h4 className={titleClasses}>{title}</h4>
                                <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-400">
                                    {links.map((link) => (
                                        <li key={link._id}>
                                            <Link href={link.url} className={linkClasses}> 
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                )}
                
                {dynamicColumns.length === 0 && !error && (
                    <p className="text-center text-gray-500 dark:text-gray-400 mb-10">
                        No footer links available.
                    </p>
                )}
                
                {error && (
                    <p className="text-center text-red-500 dark:text-red-400 mb-10">
                        {error}
                    </p>
                )}


                {/* --- Newsletter & Social Media Section --- */}
                <div className="mt-16 pt-8 border-t border-gray-300 dark:border-gray-700 flex flex-col lg:flex-row justify-between items-center">
                    
                    {/* Newsletter Subscription */}
                    <div className="lg:w-1/2 mb-6 lg:mb-0">
                        <h5 className="text-xl font-bold text-black dark:text-dark-text mb-2">Join Our Newsletter</h5>
                        <p className="text-sm text-gray-700 dark:text-gray-400 mb-4">
                            Get weekly updates on Tech, Marketing & Lifestyle trends delivered straight to your inbox.
                        </p>
                        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row">
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={isSubscribing}
                                required
                                className="w-full p-3 rounded-t-lg sm:rounded-l-lg sm:rounded-t-none border border-r-0 border-gray-400 dark:border-gray-800 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-600 transition duration-300"
                            />
                            <button 
                                type="submit" 
                                disabled={isSubscribing}
                                className="bg-red-600 dark:bg-green-500 text-white font-semibold py-3 sm:py-0 px-5 rounded-b-lg sm:rounded-r-lg sm:rounded-b-none hover:bg-red-700 dark:hover:bg-green-600 transition duration-300 shadow-md flex items-center justify-center space-x-2"
                            >
                                {isSubscribing ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <>
                                        <Mail className="w-4 h-4 hidden sm:inline" />
                                        <span>Subscribe</span>
                                    </>
                                )}
                            </button>
                        </form>
                        
                        {/* Subscription Message */}
                        {subscribeMessage.text && (
                            <div className={`mt-3 p-3 text-sm rounded transition-all duration-300 ${
                                subscribeMessage.type === 'success' 
                                ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200' 
                                : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200'
                            }`}>
                                {subscribeMessage.text}
                            </div>
                        )}
                    </div>

                    {/* Social Media Links (Dynamic from API) */}
                    <div className="lg:w-1/3 text-right">
                        <h5 className="text-lg font-bold text-black dark:text-dark-text mb-4">Connect With Us</h5>
                        <div className="flex justify-center lg:justify-end space-x-4">
                            {socialLinks.length > 0 ? (
                                socialLinks.map((social) => {
                                    const IconComponent = SocialIconMap[social.iconCode];
                                    
                                    if (!IconComponent) return null; 

                                    return (
                                        <a key={social._id} 
                                           href={social.url} 
                                           target="_blank" 
                                           rel="noopener noreferrer" 
                                           title={social.platform}
                                           className="text-gray-500 hover:text-red-600 dark:hover:text-green-400 transition-colors"
                                        >
                                            <IconComponent className="w-6 h-6" />
                                        </a>
                                    );
                                })
                            ) : (
                                <p className="text-sm text-gray-500 dark:text-gray-400">No social links added.</p>
                            )}
                        </div>
                    </div>

                </div>

                {/* Copyright (Dynamic from API) */}
                <div className="mt-10 pt-5 border-t border-gray-300 dark:border-gray-700 text-center text-xs text-gray-700 dark:text-dark-text">
                    <p className="whitespace-pre-wrap">
                        {copyrightText}
                        <span className="hidden sm:inline"> | Serving the Global Tech and Lifestyle Community.</span>
                    </p>
                    <p className="mt-1">
                        <Link href="/privacy-policy" className="hover:underline">Privacy</Link> | 
                        <Link href="/terms-of-service" className="hover:underline">Terms</Link> | 
                        <Link href="/affiliate-disclosure" className="hover:underline">Affiliate Disclosure</Link>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;