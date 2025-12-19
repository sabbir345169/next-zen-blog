"use client";
import { useState } from "react";
import { toast } from "react-hot-toast";

// API URL
const SUBSCRIBE_API_URL = "http://localhost:5000/api/v1/subscribe"; // আপনার সার্ভারের আসল URL দিন

// ছবির নিচের Newsletter CTA সেকশন
export default function Newsletter() {
    const basePath = "/assets/images/";
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    // ফন্টএন্ডে নোটিফিকেশন দেখানোর জন্য toast ব্যবহার করা হয়েছে। আপনি অন্য পদ্ধতি ব্যবহার করতে পারেন।
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch(SUBSCRIBE_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();

            if (response.ok) {
                toast.success(data.message || "Successfully Subscribed! Thank you.");
                setEmail(''); // সফল হলে ইনপুট ফিল্ড খালি করে দেওয়া
            } else {
                // সার্ভার থেকে আসা এরর মেসেজ দেখাবে (যেমন: "Already subscribed" বা "Invalid email")
                toast.error(data.message || "Subscription failed. Please try again.");
            }

        } catch (error) {
            console.error('Subscription API Error:', error);
            toast.error("Network error. Could not connect to the server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="relative w-full h-[400px] overflow-hidden">
            {/* ব্যাকগ্রাউন্ড ইমেজ, ওভারলে এবং কন্টেন্ট (আগের মতোই থাকবে) */}
            <div className="absolute inset-0">
                <img
                    src={`${basePath}newsletter_bg.jpg`}
                    alt="Newsletter Background - Canyon Road"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 dark:bg-black/70"></div>
            </div>

            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center h-full text-center">
                {/* Heading and Paragraph (আগের মতোই থাকবে) */}
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
                    Get Your Travel Inspiration <br /> Straight to Your Inbox
                </h2>
                <p className="text-lg text-gray-200 mb-8 max-w-xl">
                    Subscribe to our newsletter and receive the best blog posts, tips, and exclusive offers once a week.
                </p>
                
                {/* ফর্ম আপডেট */}
                <form 
                    className="flex flex-col sm:flex-row gap-4 w-full max-w-lg" 
                    onSubmit={handleSubmit} // ইভেন্ট হ্যান্ডলার যোগ করা হলো
                >
                    <input
                        type="email"
                        placeholder="Your Email Address"
                        className="flex-grow py-3 px-6 rounded-xl border border-white/30 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-teal-400 transition duration-300 dark:bg-gray-900/40 dark:border-gray-700"
                        value={email} // State এর সাথে যুক্ত
                        onChange={(e) => setEmail(e.target.value)} // ইনপুট ভ্যালু আপডেট
                        required
                        disabled={loading} // লোডিং অবস্থায় ডিসেবল
                    />
                    <button
                        type="submit"
                        className="bg-red-500 dark:bg-teal-400 text-white dark:text-gray-900 font-semibold py-3 px-6 rounded-xl hover:bg-red-600 dark:hover:bg-teal-500 transition duration-300 shadow-xl shadow-red-500/30 dark:shadow-teal-400/30 flex items-center justify-center"
                        disabled={loading} // লোডিং অবস্থায় ডিসেবল
                    >
                        {loading ? 'Subscribing...' : 'Subscribe'}
                    </button>
                </form>
            </div>
        </section>
    );
}