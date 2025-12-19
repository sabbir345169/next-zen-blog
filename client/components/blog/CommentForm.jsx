"use client";
import React, { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { Send } from "lucide-react";

// CommentForm.jsx (Client Component) - UPDATED


const CommentForm = ({ permalink, addCommentToUI }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        comment: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL; 

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        if (!API_BASE_URL) {
            toast.error("Configuration error. Cannot submit comment.");
            setIsSubmitting(false);
            return;
        }

        // ✅ FIX 1: সঠিক API রুট যোগ করা হলো: /blog/comments/:permalink
        const url = `${API_BASE_URL}/blog/comments/${permalink}`;
        
        try {
            // New comment will be added to the server
            const response = await axios.post(url, formData);

            if (response.data.success) {
                toast.success(response.data.message || "Comment submitted successfully.", { duration: 5000 });
                // Add the new comment to the UI state
                // সার্ভার এখন কমেন্টটি ফিরিয়ে দেবে, যা আমরা UI-তে যোগ করব।
                addCommentToUI(response.data.comment); 
                // Reset form fields
                setFormData({
                    name: '',
                    email: '',
                    comment: '',
                });
            } else {
                toast.error(response.data.message || "Failed to submit comment.");
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || "An unknown error occurred. Please try again.";
            toast.error(errorMessage);
            console.error("Comment submission error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };
    
    // ডিজাইন ১০০% ঠিক রাখা হলো
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
            <Toaster position="top-center" reverseOrder={false} />
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                Leave a Comment
            </h4>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name & Email Fields */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name*</label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            placeholder="Your Name"
                        />
                    </div>
                    <div className="flex-1">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email*</label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            placeholder="your.email@example.com"
                        />
                    </div>
                </div>

                {/* Comment Textarea */}
                <div>
                    <label htmlFor="comment" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Comment</label>
                    <textarea
                        name="comment"
                        id="comment"
                        rows="5"
                        value={formData.comment}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="Share your thoughts..."
                    ></textarea>
                </div>
                
                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`flex items-center justify-center space-x-2 px-6 py-3 font-semibold rounded-full transition duration-300 w-full 
                        ${isSubmitting 
                            ? 'bg-gray-400 dark:bg-gray-600 text-gray-200 cursor-not-allowed' 
                            : 'bg-red-600 text-white hover:bg-red-700'
                        }`}
                >
                    <Send className="w-5 h-5" />
                    <span>{isSubmitting ? 'Submitting...' : 'Post Comment'}</span>
                </button>
            </form>
        </div>
    );
};

export default CommentForm;