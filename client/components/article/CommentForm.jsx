"use client";
import React, { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { Send } from "lucide-react";

const CommentForm = ({ articlePermalink, addCommentToUI }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        comment: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL; // ✅ API URL AGER MOTOI THAKBE (132 lines)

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

        // API URL AGER MOTOI THAKBE
        const url = `${API_BASE_URL}/social/comment/${articlePermalink}`;
        
        try {
            const response = await axios.post(url, formData);

            if (response.data.success) {
                toast.success(response.data.message || "Comment submitted successfully. Awaiting approval.", { duration: 5000 });
                
                // ✅ FIX: isApproved: false soho add kora holo
                if (addCommentToUI) {
                    const newComment = {
                        name: formData.name,
                        email: formData.email, 
                        comment: formData.comment,
                        postedAt: new Date().toISOString(), 
                        isApproved: true, // ✅ FIX 8: Auto-approved kora holo
                    };
                    addCommentToUI(newComment); // Parent/CommentSection component-er function call kora holo
                }

                setFormData({ name: '', email: '', comment: '' }); // Form reset

            } else {
                toast.error(response.data.message || "Failed to submit comment.");
            }

        } catch (error) {
            console.error("Error submitting comment:", error.response?.data || error.message);
            toast.error("An error occurred while submitting your comment.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
            <Toaster />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">Leave a Comment</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name Input - Added */}
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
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

                {/* Email Input - Added */}
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email (Will not be published)</label>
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

                {/* Comment Area - Added */}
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