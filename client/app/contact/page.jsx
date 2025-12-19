"use client";
import React, { useCallback, useEffect, useState } from "react";

// Get the base API URL from environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL; // e.g., http://localhost:5000/api
const CONTACT_API_URL = `${API_BASE_URL}/contact`; // Final endpoint for POST: http://localhost:5000/api/contact
const INFO_API_URL = `${API_BASE_URL}/info`; // Final endpoint for GET: http://localhost:5000/api/info

// Default state for contact info, used before API data loads or if API fails
const defaultContactInfo = {
    email: "loading...",
    phone: "loading...",
    address: "loading...",
};

const ContactUsPage = () => {
    // Hooks like useState require the "use client" directive in the Next.js App Router
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [status, setStatus] = useState('');
    const [contactInfo, setContactInfo] = useState(defaultContactInfo);
    const [isInfoLoading, setIsInfoLoading] = useState(true);

    // --- 1. Function to Fetch Contact Info from Admin API (GET /api/info) ---
    const fetchContactInfo = useCallback(async () => {
        setIsInfoLoading(true);
        try {
            const response = await fetch(INFO_API_URL, {
                method: 'GET',
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch contact info. Status: ${response.status}`);
            }

            const result = await response.json();

            if (result.success && result.data) {
                // Set the fetched data. Use fallback empty strings if data fields are null/undefined
                setContactInfo({
                    email: result.data.email || 'N/A',
                    phone: result.data.phone || 'N/A',
                    address: result.data.address || 'N/A',
                });
            } else {
                // If API response is successful but data is empty (e.g., initial state)
                setContactInfo({
                    email: 'No Info Set',
                    phone: 'No Info Set',
                    address: 'No Info Set',
                });
            }
        } catch (error) {
            console.error('Info Fetch error:', error);
            // Set error/fallback state
            setContactInfo({
                email: 'Error loading info',
                phone: 'Error loading info',
                address: 'Error loading info',
            });
        } finally {
            setIsInfoLoading(false);
        }
    }, []);

    // Load contact info on component mount
    useEffect(() => {
        fetchContactInfo();
    }, [fetchContactInfo]);
    // --- End Info Fetching ---


    // --- 2. Contact Form Submission Logic (POST /api/contact) ---
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending message...');
        
        try {
            // --- ACTUAL API CALL TO SERVER ---
            const response = await fetch(CONTACT_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                // Send name, email, and message data to the server
                body: JSON.stringify(formData),
            });
            
            const result = await response.json();

            if (response.ok && result.success) {
                // Success case (HTTP Status 201 - Created)
                setStatus('Thank you for your message! We will get back to you soon.');
                // Clear the form fields
                setFormData({ name: '', email: '', message: '' });
                // Clear success status after a few seconds
                setTimeout(() => setStatus(''), 5000); 
            } else {
                // API returned an error (e.g., validation failed, 400 or 500 status)
                const errorMessage = result.message || result.error || 'Please try again later.';
                setStatus(`Failed to send message: ${errorMessage}`);
                // Clear error status after a few seconds
                setTimeout(() => setStatus(''), 7000);
            }

        } catch (error) {
            // Network error (fetch failed entirely)
            setStatus('Network error. Failed to send message. Please check your connection.');
            console.error('Submission error:', error);
            // Clear network error status after a few seconds
            setTimeout(() => setStatus(''), 7000);
        }
    };
    // --- End Form Submission ---


    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-2xl">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 text-center">
                    Contact Us
                </h1>
                <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
                    We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Contact Form */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Send a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                                <textarea
                                    name="message"
                                    id="message"
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                disabled={status.includes('Sending')}
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-md text-base font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-150 ease-in-out disabled:opacity-50"
                            >
                                {status.includes('Sending') ? 'Sending...' : 'Submit Message'}
                            </button>
                        </form>
                        {status && !status.includes('Sending') && (
                            <p className={`mt-4 text-center font-medium ${status.includes('Thank you') ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                {status}
                            </p>
                        )}
                    </div>

                    {/* Contact Info (Dynamic) */}
                    <div className="space-y-6 bg-gray-100 dark:bg-gray-700 p-6 rounded-xl border border-gray-200 dark:border-gray-600">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Our Info</h2>
                        {isInfoLoading ? (
                            <div className="text-center py-10 text-gray-500 dark:text-gray-400">Loading contact details...</div>
                        ) : (
                            <div className="space-y-4">
                                {/* Email */}
                                <div className="flex items-center space-x-3">
                                    <span className="text-red-600 dark:text-green-400 text-xl">📧</span>
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</p>
                                        <a href={`mailto:${contactInfo.email}`} className="text-gray-900 dark:text-white hover:underline">
                                            {contactInfo.email}
                                        </a>
                                    </div>
                                </div>
                                {/* Phone */}
                                <div className="flex items-center space-x-3">
                                    <span className="text-red-600 dark:text-green-400 text-xl">📞</span>
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Phone</p>
                                        <a href={`tel:${contactInfo.phone}`} className="text-gray-900 dark:text-white hover:underline">
                                            {contactInfo.phone}
                                        </a>
                                    </div>
                                </div>
                                {/* Address */}
                                <div className="flex items-start space-x-3">
                                    <span className="text-red-600 dark:text-green-400 text-xl">📍</span>
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Address</p>
                                        <p className="text-gray-900 dark:text-white">{contactInfo.address}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white pt-4">Follow Us</h3>
                        <div className="flex space-x-4">
                            {['🌐', '🐦', '📸', '🔗'].map((icon, index) => (
                                <a key={index} href="#" className="text-2xl hover:scale-110 transition-transform duration-200" aria-label={`Social Link ${index}`}>{icon}</a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUsPage;