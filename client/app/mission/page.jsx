"use client";
import Link from "next/link";
import React from "react";
import { Aperture, BookOpen, Code, Cpu, Globe, Lightbulb, Plane, Target, Utensils, Zap } from "lucide-react";

// The core categories mapped to relevant icons
const CORE_PILLARS = [
    { name: "Future Technology", icon: Cpu, color: "text-blue-500", description: "Deep dives into AI, Machine Learning, Cyber Security, and Cloud Computing." },
    { name: "Digital Mastery", icon: Code, color: "text-red-500", description: "Advanced Web Development tutorials, Programming languages, and Software Trends." },
    { name: "Creative Living", icon: Utensils, color: "text-green-500", description: "Exploring global Food & Kitchen ideas, Fashion insights, and Trending topics." },
    { name: "Global Perspectives", icon: Plane, color: "text-yellow-500", description: "Inspiring Travel guides, Marketing strategies, and holistic Design principles." },
];

// Highlight Card Component for Mission Pillars
const PillarCard = ({ title, description, icon: Icon, color }) => (
    <div className="flex flex-col h-full p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border-l-4 border-l-red-500 dark:border-l-green-400 transform transition-all duration-700 ease-out hover:shadow-2xl hover:scale-[1.03] hover:rotate-1">
        <Icon className={`w-10 h-10 flex-shrink-0 mb-4 ${color}`} />
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
        <p className="text-gray-700 dark:text-gray-300 flex-grow">{description}</p>
    </div>
);

const MissionPage = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-700 py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header Section */}
                <header className="text-center mb-16 p-8 md:p-12 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border-b-8 border-red-600 dark:border-green-500 transform transition duration-500 hover:scale-[1.005]">
                    <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4 flex items-center justify-center">
                        <Target className="w-10 h-10 mr-4 text-red-600 dark:text-green-400" />
                        Our Mission
                    </h1>
                    <p className="mt-4 text-xl md:text-2xl text-gray-600 dark:text-gray-400 font-medium">
                        Empowering curiosity across the digital and physical world.
                    </p>
                </header>

                {/* Core Vision Statement */}
                <section className="mb-16 p-8 bg-red-100 dark:bg-red-900/30 rounded-2xl border border-red-300 dark:border-red-800 shadow-xl">
                    <h2 className="text-4xl font-bold text-red-700 dark:text-green-400 mb-4 text-center">
                        The Vision
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-800 dark:text-gray-200 leading-relaxed text-center italic">
                        "To be the definitive source of knowledge, connecting the complex dots between technology, business, and modern lifestyle, enabling our readers to thrive in an ever-evolving digital landscape."
                    </p>
                </section>

                {/* Pillars of Content - Category Focus */}
                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-10 text-center border-b pb-3 border-gray-300 dark:border-gray-700">
                        Our Four Content Pillars
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {CORE_PILLARS.map((item, index) => (
                            <PillarCard 
                                key={index} 
                                title={item.name} 
                                description={item.description} 
                                icon={item.icon} 
                                color={item.color}
                            />
                        ))}
                    </div>
                </section>
                
                {/* CTA */}
                <div className="mt-16 text-center p-8 bg-green-100 dark:bg-green-900/30 rounded-2xl shadow-inner border border-green-300 dark:border-green-700 transition duration-500 transform hover:scale-[1.01]">
                    <h3 className="text-3xl font-bold text-green-700 dark:text-green-400 mb-3">Ready to Explore?</h3>
                    <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
                        Dive into the categories that shape our mission and your future.
                    </p>
                    <Link 
                        href="/"
                        className="inline-flex items-center px-8 py-3 bg-red-600 text-white font-bold rounded-full shadow-lg transition duration-300 transform hover:scale-105 hover:bg-red-700 dark:bg-green-500 dark:hover:bg-green-600 dark:text-gray-900 group"
                    >
                        Browse All Articles
                        <Globe className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:rotate-12" />
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default MissionPage;
