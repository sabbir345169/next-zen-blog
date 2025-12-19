"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, ChevronsRight } from "lucide-react";

// app/article-archive/page.jsx



const ArchiveItem = ({ date, title }) => (
    <motion.li
        initial={{ x: -10, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="py-3 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors rounded-md px-2 -mx-2"
    >
        <a href={`/blog/${title.toLowerCase().replace(/\s/g, '-')}`} className="flex justify-between items-center group">
            <span className="text-lg font-medium text-gray-800 dark:text-gray-100 group-hover:text-red-600 transition-colors">
                {title}
            </span>
            <span className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                {date} <ChevronsRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </span>
        </a>
    </motion.li>
);

const ArticleArchivePage = () => {
    // Dummy Data structured by Year and Month
    const archiveData = {
        2025: {
            October: [
                { title: "Next.js 15: New Features Deep Dive", date: "Oct 5" },
                { title: "Best Practices for Modern CSS", date: "Oct 1" },
            ],
            September: [
                { title: "Understanding React Server Components", date: "Sep 28" },
                { title: "10 Travel Hacks for Budget Trips", date: "Sep 15" },
            ],
        },
        2024: {
            December: [
                { title: "Year in Review: Top Tech Trends", date: "Dec 31" },
            ],
        },
    };

    const [selectedYear, setSelectedYear] = useState('2025');

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-8 transition-colors duration-500">
            <header className="text-center mb-12 max-w-4xl mx-auto">
                <Calendar className="w-12 h-12 mx-auto text-red-500 mb-3" />
                <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
                    Article Archive
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                    A chronological journey through all our published articles, organized by year and month.
                </p>
            </header>

            <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-10">
                {/* Sidebar: Year Selection */}
                <motion.div 
                    className="w-full lg:w-1/4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border-l-4 border-red-500 h-fit"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white border-b pb-2">Select Year</h3>
                    <ul className="space-y-3">
                        {Object.keys(archiveData).reverse().map(year => (
                            <li key={year}>
                                <motion.button
                                    onClick={() => setSelectedYear(year)}
                                    className={`w-full text-left py-2 px-3 rounded-lg font-semibold transition-colors duration-200 ${
                                        selectedYear === year 
                                        ? 'bg-red-500 text-white shadow-md hover:bg-red-600' 
                                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                                    }`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    {year}
                                </motion.button>
                            </li>
                        ))}
                    </ul>
                </motion.div>

                {/* Main Content: Monthly Archive */}
                <div className="w-full lg:w-3/4">
                    <motion.h2 
                        key={selectedYear}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl font-extrabold mb-8 text-gray-900 dark:text-white"
                    >
                        Archive for {selectedYear}
                    </motion.h2>

                    <div className="space-y-10">
                        {Object.entries(archiveData[selectedYear] || {}).map(([month, posts], index) => (
                            <motion.section
                                key={month}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-xl"
                            >
                                <h3 className="text-3xl font-bold mb-4 text-red-600 dark:text-red-400 border-b pb-2">{month} ({posts.length})</h3>
                                <ul className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {posts.map((post, postIndex) => (
                                        <ArchiveItem key={postIndex} {...post} />
                                    ))}
                                </ul>
                            </motion.section>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ArticleArchivePage;