// components/CommentForm.jsx

"use client";
import React, { useCallback, useState } from "react";

/**
 * ব্লগ পোস্টে কমেন্ট সাবমিট করার জন্য ক্লায়েন্ট কম্পোনেন্ট।
 * @param {Object} props
 * @param {string} props.permalink - যে ব্লগ পোস্টে কমেন্ট করা হবে তার permalink (slug)।
 * @param {function} props.onCommentSuccess - সফলভাবে কমেন্ট পোস্ট হওয়ার পর কল করার জন্য ঐচ্ছিক ফাংশন।
 */
const CommentForm = ({ permalink, onCommentSuccess }) => {
    // 1. State Management
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [commentContent, setCommentContent] = useState(""); // content থেকে নাম পরিবর্তন করা হলো
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null); // { type: 'success' | 'error', text: string }

    // API URL সঠিকভাবে সেট করা হলো
    // NEXT_PUBLIC_API_BASE_URL আপনার .env ফাইলে সেট করা থাকা উচিত
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";
    
    // ✅ 100% সঠিক API ENDPOINT (index.js এবং blogRoute.js অনুযায়ী)
    // /api/blog বেস-রুটে রুট মাউন্ট করা আছে, এবং রুট হলো /comments/:permalink
    const API_ENDPOINT = `${API_BASE_URL}/api/blog/comments/${permalink}`; 
    // -------------------------

    // 2. Submit Handler
    const handleSubmit = useCallback(async (e) => {
        e.preventDefault();
        
        if (!commentContent.trim()) {
            setMessage({ type: 'error', text: "Comment content cannot be empty." });
            return;
        }

        setLoading(true);
        setMessage(null);

        try {
            const response = await fetch(API_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ 
                    // Controller-এ রিসিভ করার নাম অনুযায়ী: name, email, comment
                    name: name.trim(), 
                    email: email.trim(),
                    comment: commentContent.trim()
                }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setMessage({ type: 'success', text: "মন্তব্য সফলভাবে পোস্ট করা হয়েছে! এটি এখন দেখা যাবে।" });
                
                if (onCommentSuccess) {
                    // নতুন কমেন্টটি (data.comment) প্যারেন্ট কম্পোনেন্টকে পাঠানো হলো
                    onCommentSuccess(data.comment); 
                }
                
                // ফর্ম রিসেট করা
                setName("");
                setEmail("");
                setCommentContent("");
            } else {
                setMessage({ type: 'error', text: data.message || "মন্তব্য পোস্ট করার সময় একটি ত্রুটি হয়েছে।" });
            }
        } catch (error) {
            console.error("Network or Fetch Error:", error);
            setMessage({ type: 'error', text: "নেটওয়ার্ক সংযোগে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।" });
        } finally {
            setLoading(false);
        }
    }, [name, email, commentContent, API_ENDPOINT, onCommentSuccess]);


    // 3. Render Structure
    return (
        <section className="mt-8 p-6 bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Leave a Comment</h3>
            
            {/* Status Message */}
            {message && (
                <div 
                    className={`p-3 mb-4 rounded-lg text-sm font-medium ${
                        message.type === 'success' 
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300 border border-green-300' 
                            : 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300 border border-red-300'
                    }`}
                >
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name and Email fields */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <input
                        type="text"
                        placeholder="আপনার নাম *"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-red-500 focus:border-red-500 transition"
                    />
                    <input
                        type="email"
                        placeholder="আপনার ইমেইল *"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-red-500 focus:border-red-500 transition"
                    />
                </div>
                
                {/* Comment Textarea */}
                <textarea
                    className="w-full p-4 border rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-red-500 focus:border-red-500 transition"
                    rows="3"
                    placeholder="আপনার মন্তব্য লিখুন... *"
                    value={commentContent}
                    onChange={(e) => setCommentContent(e.target.value)}
                    required
                    disabled={loading}
                ></textarea>
                
                {/* Submit Button */}
                <button 
                    type="submit"
                    className="mt-3 px-6 py-2 bg-red-500 text-white font-semibold rounded-full hover:bg-red-600 transition duration-300 disabled:bg-red-400 disabled:cursor-not-allowed"
                    disabled={loading}
                >
                    {loading ? 'পোস্ট করা হচ্ছে...' : 'মন্তব্য পোস্ট করুন'}
                </button>
            </form>
        </section>
    );
};

export default CommentForm;