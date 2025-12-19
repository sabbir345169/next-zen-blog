"use client";
import React from "react";

// components/BlogListNewsletter.jsx

export default function BlogListNewsletter() {
    return (
        <div className="bg-gray-800 dark:bg-gray-950 p-6 rounded-xl shadow-lg text-white border border-gray-700">
            <h3 className="text-xl font-bold mb-2 text-teal-400 dark:text-red-400">
                Newsletter Form
            </h3>
            <p className="text-sm text-gray-300 mb-4">
                This form works with any Email Marketing services like Mailchimp, ConvertKit etc.
            </p>
            <form className="space-y-3">
                <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full p-3 rounded-lg border border-gray-600 bg-gray-700 dark:bg-gray-900 text-white placeholder-gray-400 focus:ring-red-500 focus:border-red-500 focus:outline-none"
                    aria-label="Your Name"
                />
                <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full p-3 rounded-lg border border-gray-600 bg-gray-700 dark:bg-gray-900 text-white placeholder-gray-400 focus:ring-red-500 focus:border-red-500 focus:outline-none"
                    required
                    aria-label="Your Email Address"
                />
                <button
                    type="submit"
                    className="w-full bg-red-500 dark:bg-teal-400 text-white dark:text-gray-900 font-semibold py-3 rounded-lg hover:bg-red-600 dark:hover:bg-teal-500 transition duration-300 shadow-md"
                >
                    SUBSCRIBE
                </button>
            </form>
        </div>
    );
}