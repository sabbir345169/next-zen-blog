"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

// components/GlobalSearchBar.jsx

const GlobalSearchBar = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            console.log("Searching for:", searchTerm);
            // 🚨 এখানে আপনার Next.js রাউটার দিয়ে সার্চ রেজাল্ট পেজে রিডাইরেক্ট করার লজিক লিখতে হবে।
            // যেমন: router.push(`/search?q=${searchTerm}`);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="px-5 md:px-12 lg:px-28 mb-16"
        >
            <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
                <div 
                    className="flex border-4 border-black dark:border-green-400 rounded-lg overflow-hidden 
                                shadow-xl dark:shadow-green-500/50 transition-all duration-300 hover:shadow-2xl"
                >
                    <input
                        type="search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search all blogs, guides, and resources..."
                        className="flex-grow p-4 text-lg outline-none bg-white dark:bg-black dark:text-dark-text placeholder-gray-500 dark:placeholder-gray-600"
                    />
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        type="submit"
                        className="px-6 bg-red-600 text-white dark:bg-red-400 dark:text-black font-bold flex items-center transition-colors duration-300 hover:bg-red-700 dark:hover:bg-red-500"
                    >
                        <svg className="w-6 h-6 mr-2 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        Search
                    </motion.button>
                </div>
            </form>
        </motion.div>
    );
};

export default GlobalSearchBar;