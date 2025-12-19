"use client";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";

// File: page.jsx (Updated with dynamic API fetch)

import { 
    BookOpen, Briefcase, Clock, Code, Cpu, DollarSign, Globe, MapPin, Star, TrendingUp, Utensils, Zap,
    Loader2, // Added for loading state
    AlertTriangle, CheckCircle // Added for error/no jobs state
} from "lucide-react";

// --- Icon Mapping Utility ---
// আপনার ডাটাবেস থেকে আসা iconName-এর সাথে Lucide কম্পোনেন্ট ম্যাপিং
const IconMap = {
    Cpu, Code, TrendingUp, Utensils, Briefcase, 
    BookOpen, Clock, Globe, Zap, Star, 
};

// ডায়নামিকভাবে আইকন কম্পোনেন্ট লোড করার জন্য
const getIconComponent = (iconName) => {
    // case-insensitive match (optional but robust)
    const normalizedName = iconName ? iconName.charAt(0).toUpperCase() + iconName.slice(1) : 'Briefcase';
    // ডিফল্ট হিসেবে Briefcase ব্যবহার করা হয়েছে যদি কোনো আইকন না পাওয়া যায়
    return IconMap[normalizedName] || Briefcase; 
};


// Job Role Card Component
const JobCard = ({ role, location, salary, iconName, description, link }) => {
    const Icon = getIconComponent(iconName); // Use dynamic icon component
    return (
        <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-2xl shadow-xl border-t-4 border-red-500 dark:border-green-500 transition-all duration-700 transform hover:scale-[1.03] hover:shadow-2xl hover:shadow-red-400/50 dark:hover:shadow-green-500/50 group">
            <div className="flex items-start justify-between mb-4">
                <Icon className="w-10 h-10 text-red-600 dark:text-green-400 transition-transform duration-500 group-hover:rotate-6" />
                <span className="text-sm font-semibold text-red-500 dark:text-green-500 bg-red-100 dark:bg-green-900/40 px-3 py-1 rounded-full">{location}</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{role}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>
            
            <div className="flex justify-between items-center mt-6">
                <div className="flex items-center text-lg font-medium text-gray-700 dark:text-gray-300">
                    <DollarSign className="w-5 h-5 mr-2 text-red-600 dark:text-green-400" />
                    {salary}
                </div>
                <Link 
                    href={link}
                    className="inline-flex items-center px-4 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-md transition duration-300 transform hover:scale-105 hover:bg-red-700 dark:bg-green-500 dark:hover:bg-green-600 dark:text-gray-900"
                >
                    Apply Now
                </Link>
            </div>
        </div>
    );
};

// Why Join Us Highlights (unchanged)
const BENEFITS = [
    { title: "Global Remote First", icon: Globe, description: "Work from anywhere with full flexibility in your schedule." },
    { title: "Growth Stipend", icon: BookOpen, description: "Annual allowance for courses, conferences, and certifications." },
    { title: "Unlimited PTO", icon: Clock, description: "Take the time you need to recharge and maintain balance." },
    { title: "Creative Freedom", icon: Zap, description: "Lead content creation in your niche, from AI to Food trends." },
];


const CareersPage = () => {
    const [jobs, setJobs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // API URL .env.local থেকে
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
    // ক্লায়েন্ট-সাইট পাবলিক জব পোস্ট এন্ডপয়েন্ট: /api/jobs/active
    const API_URL = `${API_BASE_URL}/jobs/active`; 

    const fetchJobs = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        if (!API_BASE_URL) {
            setError("Configuration Error: API Base URL is missing. Check your .env.local file.");
            setIsLoading(false);
            return;
        }

        try {
            const response = await fetch(API_URL);
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ message: 'Server error' }));
                throw new Error(errorData.message || `Failed to fetch jobs with status: ${response.status}`);
            }

            const data = await response.json();
            // ডাটাবেস থেকে আসা data.data অ্যারে সেট করা
            setJobs(data.data || []); 
        } catch (err) {
            setError(`Failed to fetch open positions. Error: ${err.message}`);
            setJobs([]); 
        } finally {
            setIsLoading(false);
        }
    }, [API_URL, API_BASE_URL]);

    useEffect(() => {
        fetchJobs();
    }, [fetchJobs]);

    
    // Loading State Component
    const LoadingState = () => (
        <div className="flex items-center justify-center p-8 text-xl text-gray-600 dark:text-gray-400">
            <Loader2 className="w-8 h-8 mr-3 animate-spin text-red-600 dark:text-green-400" />
            <span>Loading open positions...</span>
        </div>
    );

    // Error State Component
    const ErrorState = () => (
        <div className="p-8 text-center bg-red-100 dark:bg-red-900/30 rounded-xl border border-red-300 dark:border-red-800">
            <AlertTriangle className="w-8 h-8 text-red-700 dark:text-red-400 mx-auto mb-3" />
            <h3 className="text-xl font-semibold text-red-800 dark:text-red-400 mb-2">Could not load job posts.</h3>
            <p className="text-red-700 dark:text-red-300 text-sm">Please ensure the server is running and the API path is correct. ({error})</p>
        </div>
    );
    
    // No Jobs State Component
    const NoJobsState = () => (
        <div className="p-8 text-center bg-gray-100 dark:bg-gray-700 rounded-xl border border-gray-300 dark:border-gray-600">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-3" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No Open Positions</h3>
            <p className="text-gray-600 dark:text-gray-300">We are currently not hiring, but check back soon or send us your CV!</p>
        </div>
    );
    

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-700 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header Section */}
                <header className="text-center mb-16 p-8 md:p-12 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border-b-8 border-red-600 dark:border-green-500 transform transition duration-500 hover:scale-[1.005]">
                    <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4">
                        Join Our Mission
                    </h1>
                    <p className="mt-4 text-xl md:text-2xl text-gray-600 dark:text-gray-400 font-medium flex items-center justify-center">
                        <Briefcase className="w-6 h-6 mr-3 text-red-600 dark:text-green-400" />
                        Shape the future of multi-category content with Blog-App.
                    </p>
                </header>

                {/* Why Join Us */}
                <section className="mb-20">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-10">Why Blog-App?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {BENEFITS.map((benefit, index) => (
                            <div 
                                key={index} 
                                className="p-6 bg-red-50 dark:bg-gray-700 rounded-xl border-l-4 border-red-500 dark:border-green-400 shadow-md text-center transition-all duration-500 hover:bg-red-100 dark:hover:bg-gray-600 transform hover:-translate-y-1 group"
                            >
                                <benefit.icon className="w-8 h-8 text-red-600 dark:text-green-400 mx-auto mb-3 transition-transform duration-500 group-hover:scale-110" />
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{benefit.title}</h3>
                                <p className="text-gray-700 dark:text-gray-300 text-sm">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
                
                {/* Open Positions (Dynamic) */}
                <section className="mb-20">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-10">Open Positions</h2>
                    
                    {isLoading && <LoadingState />}
                    {error && <ErrorState />}
                    
                    {/* Render Fetched Jobs or No Jobs State */}
                    {!isLoading && !error && (
                        jobs.length > 0 ? (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {jobs.map((job) => (
                                    <JobCard 
                                        key={job._id}
                                        role={job.role}
                                        location={job.location}
                                        salary={job.salaryRange} 
                                        iconName={job.iconName} 
                                        description={job.description}
                                        link={`/careers/${job.role.toLowerCase().replace(/[^a-z0-9]/g, '-')}`} // Dynamic link example
                                    />
                                ))}
                            </div>
                        ) : (
                            <NoJobsState />
                        )
                    )}
                </section>

                {/* Culture CTA */}
                <div className="mt-12 p-10 bg-red-600 dark:bg-green-600 rounded-3xl text-white dark:text-gray-900 shadow-2xl text-center transition-colors duration-500">
                    <h3 className="text-3xl md:text-4xl font-extrabold mb-3 flex items-center justify-center">
                        <Star className="w-8 h-8 mr-3 animate-pulse" />
                        A Culture of Growth & Exploration
                    </h3>
                    <p className="text-xl font-medium mb-6">
                        We encourage our team to constantly learn and explore all facets of our diverse content landscape.
                    </p>
                    <Link 
                        href="/team"
                        className="inline-block px-8 py-3 bg-white text-red-600 dark:text-green-600 font-bold rounded-full shadow-lg transition duration-300 transform hover:scale-105 hover:shadow-xl"
                    >
                        Meet the Team
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default CareersPage;