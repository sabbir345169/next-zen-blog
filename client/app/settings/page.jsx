"use client";
import React from "react";
import { useTheme } from "@/components/ThemeContext";

const SettingsPage = () => {
    // Theme context থেকে theme state এবং toggle function নিন
    const { theme, toggleTheme } = useTheme();

    return (
        // ডার্ক মোডে স্টাইলিংয়ের জন্য dark:bg-black এবং dark:text-green-400 ব্যবহার করা হয়েছে 
        <div className="min-h-screen p-8 dark:bg-dark-background dark:text-dark-text transition-colors duration-500">
            <h1 className="text-4xl font-bold mb-8">Settings</h1>
            
            <div className="bg-white p-6 rounded-lg shadow-lg border border-black dark:bg-gray-900 dark:border-dark-text max-w-lg">
                <h2 className="text-2xl font-semibold mb-4 border-b pb-2 dark:border-dark-text">Display Preferences</h2>
                
                <div className="flex justify-between items-center">
                    <p className="text-lg">Dark Mode</p>
                    
                    {/* থিম টগল করার বাটন */}
                    <button
                        onClick={toggleTheme}
                        className={`
                            px-4 py-2 rounded-full font-medium transition-all duration-300 border border-black
                            ${theme === 'dark' 
                                ? 'bg-dark-text text-dark-background hover:bg-green-700 dark:border-dark-text' 
                                : 'bg-gray-200 text-black hover:bg-gray-300'
                            }
                        `}
                    >
                        {theme === 'light' ? 'Switch to Dark 🌙' : 'Switch to Light ☀️'}
                    </button>
                </div>
                
                <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                    Currently set to <span className="font-bold">{theme.toUpperCase()}</span> mode.
                </p>
            </div>
        </div>
    );
};

export default SettingsPage;