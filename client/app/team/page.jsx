"use client";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";

import { 
    Users, Star, 
    Loader2, // Added for loading state
    AlertTriangle // Added for error state
} from "lucide-react";

// --- Utility: Get Initials ---
// মেম্বারদের নামের আদ্যক্ষর (initials) বের করার ফাংশন।
const getInitials = (fullName) => {
    if (!fullName) return 'NA';
    
    // নাম স্পেস দ্বারা বিভক্ত করা
    const parts = fullName.split(' ');
    
    // প্রথম এবং শেষ অংশের প্রথম অক্ষর নেওয়া
    let initials = parts[0].charAt(0);
    
    if (parts.length > 1) {
        // যদি একাধিক অংশ থাকে, তবে শেষ অংশের প্রথম অক্ষর যোগ করা
        initials += parts[parts.length - 1].charAt(0);
    } else if (parts[0].length > 1) {
        // যদি শুধুমাত্র একটি শব্দ থাকে, তবে প্রথম দুটি অক্ষর নেওয়া
        initials += parts[0].charAt(1);
    }
    
    return initials.toUpperCase();
};


// Team Member Card Component
const MemberCard = ({ member }) => {
    const { name, role, category, linkedin, facebook } = member;
    
    // নামের আদ্যক্ষর বের করা
    const initials = getInitials(name); 

    // র্যান্ডম ব্যাকগ্রাউন্ড কালার তৈরির জন্য (ঐচ্ছিক)
    const bgColor = `hsl(${initials.charCodeAt(0) * 10 % 360}, 60%, 50%)`;

    return (
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-xl border-t-8 border-red-500 dark:border-green-500 transition-all duration-500 transform hover:scale-[1.03] hover:shadow-2xl hover:shadow-red-400/50 dark:hover:shadow-green-500/50 flex flex-col items-center text-center">
            
            <div className="relative w-32 h-32 mb-4">
                 {/* 📛 আদ্যক্ষর (Initials) ব্যবহার করা হলো 📛 */}
                <div 
                    style={{ backgroundColor: bgColor }}
                    className="w-full h-full object-cover rounded-full border-4 border-white dark:border-gray-700 shadow-md flex items-center justify-center text-white text-3xl font-bold transition-transform duration-500 group-hover:rotate-3"
                >
                    {initials}
                </div>
                
                {/* ক্যাটেগরি/রোল আইকন আর দেখানো হচ্ছে না, শুধুমাত্র আদ্যক্ষর থাকবে */}
            </div>
            
            <h3 className="text-xl font-extrabold text-gray-900 dark:text-white mb-1">{name}</h3>
            <p className="text-sm font-semibold text-red-600 dark:text-green-400 mb-2">{role}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 px-2 italic">{category}</p>

            {/* Social Links */}
            <div className="flex space-x-3 mt-auto">
                {linkedin && (
                    <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 transition-colors">
                        {/* <Linkedin className="w-5 h-5" /> */}
                    </a>
                )}
                {facebook && (
                    <a href={facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-800 transition-colors">
                        {/* <Twitter className="w-5 h-5" /> */}
                    </a>
                )}
            </div>
        </div>
    );
};


// No Members State Component
const NoMembersState = () => (
    <div className="text-center p-12 bg-white dark:bg-gray-800 rounded-xl shadow-inner text-gray-600 dark:text-gray-400 col-span-full">
        <AlertTriangle className="w-8 h-8 mx-auto mb-3 text-yellow-500" />
        <h3 className="text-xl font-bold mb-2">No Team Members Found</h3>
        <p>It looks like there are no team members listed right now. Please check back later!</p>
    </div>
);


// Main Team Page Component (API Integration)
const TeamPage = () => {
    // API URL .env.local বা .env থেকে নেওয়া
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
    // সম্পূর্ণ API URL: http://localhost:5000/api/team
    const API_URL = `${API_BASE_URL}/team`;

    const [teamMembers, setTeamMembers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // 1. API Fetch Logic (GET)
    const fetchTeamMembers = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        if (!API_BASE_URL) {
            setError("Configuration Error: API Base URL is missing. Check your .env.local file.");
            setIsLoading(false);
            return;
        }

        try {
            // GET request to fetch team members data
            const response = await fetch(API_URL);
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ message: 'Server error' }));
                throw new Error(errorData.message || `Failed to fetch team members with status: ${response.status}`);
            }

            const data = await response.json();
            // ডাটাবেস থেকে আসা data.data অ্যারে সেট করা
            setTeamMembers(data.data || []); 
        } catch (err) {
            setError(`Failed to load team members. Error: ${err.message}`);
            setTeamMembers([]); 
        } finally {
            setIsLoading(false);
        }
    }, [API_URL, API_BASE_URL]);

    useEffect(() => {
        fetchTeamMembers();
    }, [fetchTeamMembers]);


    // UI Rendering
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16 transition-colors duration-700">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <header className="text-center mb-12 p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border-b-4 border-red-500 dark:border-green-400 transform transition duration-500">
                    <Users className="w-12 h-12 mx-auto text-red-600 dark:text-green-400 mb-4" />
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-2">
                        Meet Our Team
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        The creative minds and technical experts behind the Blog-App platform.
                    </p>
                </header>
                
                {/* Loading and Error States */}
                {isLoading && (
                    <div className="text-center p-12 bg-white dark:bg-gray-800 rounded-xl text-gray-600 dark:text-gray-400 flex items-center justify-center space-x-2">
                        <Loader2 className="w-6 h-6 animate-spin" />
                        <p>Loading the team members...</p>
                    </div>
                )}

                {error && (
                    <div className="p-4 rounded-lg flex items-center bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 my-4">
                        <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0" />
                        <p className="text-sm font-medium">{error}</p>
                    </div>
                )}
                
                {/* Team Members Grid (Dynamic Content) */}
                {!isLoading && (
                    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {teamMembers.length > 0 ? (
                            teamMembers.map((member) => (
                                // MongoDB থেকে আসা _id ব্যবহার করা হলো
                                <MemberCard key={member._id} member={member} />
                            ))
                        ) : (
                            <NoMembersState />
                        )}
                    </section>
                )}

                {/* Culture Section */}
                <div className="mt-16 p-10 bg-red-100 dark:bg-green-900/30 rounded-3xl shadow-inner border border-red-300 dark:border-green-700 transition-colors duration-500">
                    <h2 className="text-3xl font-bold text-red-700 dark:text-green-400 mb-4 flex items-center justify-center">
                        <Star className="w-6 h-6 mr-3" />
                        Our Collaborative Philosophy
                    </h2>
                    <p className="text-xl text-gray-800 dark:text-gray-300 leading-relaxed text-center">
                        We thrive on collaboration, curiosity, and continuous improvement. Our team structure ensures that every category, from the most technical to the most creative, receives expert attention and passion.
                    </p>
                </div>

                {/* Join Us CTA */}
                <div className="mt-12 text-center">
                    <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">Ready to join our dynamic force?</p>
                    <Link 
                        href="/careers"
                        className="inline-flex items-center px-10 py-4 bg-red-600 text-white font-bold text-lg rounded-full shadow-lg transition duration-300 transform hover:scale-105 hover:bg-red-700 dark:bg-green-500 dark:hover:bg-green-600 dark:text-gray-900 group"
                    >
                        Explore Open Careers 
                        <Users className="w-6 h-6 ml-3 transition-transform duration-300 group-hover:rotate-12" />
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default TeamPage;