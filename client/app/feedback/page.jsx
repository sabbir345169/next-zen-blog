"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, MessageSquare, Send, Star } from "lucide-react";

// API URL Setup (Assuming this file has access to .env variables)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL; 
const FEEDBACK_API_URL = `${API_BASE_URL}/feedback`; // Final endpoint for POST: http://localhost:5000/api/feedback


const FeedbackForm = () => {
    const [rating, setRating] = useState(0);
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (rating === 0) {
            setError('Please select a star rating.');
            return;
        }
        
        setIsSubmitting(true);
        setError(null);

        try {
            // Data structure must match the backend model
            const feedbackData = {
                rating: rating,
                message: message,
                // You can add name/email fields to the form if you want to collect them
                // name: e.target.name.value, 
                // email: e.target.email.value
            };

            const response = await fetch(FEEDBACK_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(feedbackData),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.error || `Submission failed. Status: ${response.status}`);
            }

            // Success
            setSubmitted(true);
            
        } catch (err) {
            console.error('Feedback Submission Error:', err);
            setError(err.message || 'Failed to submit feedback. Please check the server connection.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <motion.div 
                initial={{ scale: 0.8, opacity: 0 }} 
                animate={{ scale: 1, opacity: 1 }} 
                className="text-center p-10 bg-green-50 dark:bg-green-900/30 rounded-xl shadow-2xl border border-green-200 dark:border-green-800"
            >
                <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-600" />
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Thank You!</h2>
                <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">Your valuable feedback has been successfully recorded.</p>
            </motion.div>
        );
    }

    return (
        <motion.form 
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            {/* ... Rating Section ... */}
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Overall Rating
                </label>
                <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setRating(i)}
                            className="cursor-pointer"
                        >
                            <Star 
                                className={`w-8 h-8 transition-colors duration-200 ${
                                    i <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'
                                }`}
                            />
                        </motion.div>
                    ))}
                </div>
                {error && error.includes('rating') && (
                    <p className="mt-2 text-sm text-red-500">{error}</p>
                )}
            </div>

            {/* ... Message Section ... */}
            <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Feedback/Suggestion (Required)
                </label>
                <motion.textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    placeholder="Tell us what you love, or how we can improve our content, design, or features..."
                    className="w-full p-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-red-500 focus:border-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition duration-300"
                    whileFocus={{ scale: 1.01, boxShadow: "0 0 0 3px rgba(239, 68, 68, 0.5)" }}
                />
            </div>
            
            {/* Error Message for general/API errors */}
            {error && !error.includes('rating') && (
                <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-lg text-center">
                    {error}
                </div>
            )}

            <motion.button
                type="submit"
                disabled={isSubmitting || rating === 0}
                className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-red-600 hover:bg-red-700 transition duration-300 transform hover:scale-[1.02] disabled:opacity-50"
                whileHover={{ boxShadow: "0 10px 15px -3px rgba(239, 68, 68, 0.3)" }}
                whileTap={{ scale: 0.98 }}
            >
                <Send className="w-5 h-5 mr-2" />
                {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
            </motion.button>
        </motion.form>
    );
};

// ... Rest of the component (GiveFeedbackPage) remains the same ...

const GiveFeedbackPage = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-8 transition-colors duration-500 flex items-center justify-center">
            <div className="max-w-xl w-full bg-white dark:bg-gray-800 p-8 sm:p-10 rounded-2xl shadow-2xl border-t-8 border-red-500">
                <header className="text-center mb-8">
                    <MessageSquare className="w-12 h-12 mx-auto text-red-500 mb-3" />
                    <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                        Share Your Thoughts
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Help us improve! We read every single piece of feedback.
                    </p>
                </header>
                <FeedbackForm />
            </div>
        </div>
    );
};

export default GiveFeedbackPage;