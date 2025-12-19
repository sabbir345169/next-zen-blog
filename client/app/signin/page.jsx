"use client";
import React, { useState } from "react";
import { Lock, LogIn, Mail, User, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";

// Next.js App Router থেকে useRouter hook ব্যবহার করে navigation-এর জন্য import করা হয়েছে

// A modern and theme-friendly component for the Sign-Up form.
const SignUpForm = () => {
    const router = useRouter(); // useRouter hook initialization
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    // Sign-up handler (your actual registration API call goes here)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            setIsLoading(false);
            return;
        }

        // --- Simulated API Call ---
        console.log("Signing up with:", { name, email, password });
        
        try {
            await new Promise(resolve => setTimeout(resolve, 2000)); // Simulation: 2 seconds loading
            
            // Simulation: Assume registration is successful
            console.log("Registration successful! Redirecting to Sign In...");
            setError('Registration Successful! Redirecting to Sign In...');
            
            // In a real app, you might redirect after a short delay
            setTimeout(() => {
                router.push('/auth/signin');
            }, 1000);

        } catch (err) {
            setError('An error occurred during registration. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };
    
    // Handler for navigating back to Sign-In page
    const handleSignInClick = (e) => {
        e.preventDefault();
        // Navigating to the Sign In page path: /auth/signin
        router.push('/auth/signin');
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 
                        bg-gray-100 dark:bg-gray-900 transition-colors duration-700">
            
            <div className="w-full max-w-md p-8 sm:p-10 
                            bg-white dark:bg-gray-800 
                            rounded-3xl shadow-2xl 
                            transform transition-all duration-700 
                            hover:shadow-red-500/30 dark:hover:shadow-red-500/40">
                
                {/* --- HEADER --- */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white transition-colors duration-700">
                        Create Account
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">
                        Join our community of bloggers
                    </p>
                </div>

                {/* --- FORM --- */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Name Field */}
                    <div>
                        <label 
                            htmlFor="name" 
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors duration-700 mb-2"
                        >
                            Full Name
                        </label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500"/>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Your Name"
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 
                                            rounded-xl focus:ring-red-500 focus:border-red-500 
                                            bg-gray-50 dark:bg-gray-700 dark:text-white 
                                            transition duration-500 shadow-inner hover:shadow-md"
                                disabled={isLoading}
                            />
                        </div>
                    </div>

                    {/* Email Field */}
                    <div>
                        <label 
                            htmlFor="email" 
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors duration-700 mb-2"
                        >
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500"/>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="example@email.com"
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 
                                            rounded-xl focus:ring-red-500 focus:border-red-500 
                                            bg-gray-50 dark:bg-gray-700 dark:text-white 
                                            transition duration-500 shadow-inner hover:shadow-md"
                                disabled={isLoading}
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div>
                        <label 
                            htmlFor="password" 
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors duration-700 mb-2"
                        >
                            Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500"/>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 
                                            rounded-xl focus:ring-red-500 focus:border-red-500 
                                            bg-gray-50 dark:bg-gray-700 dark:text-white 
                                            transition duration-500 shadow-inner hover:shadow-md"
                                disabled={isLoading}
                            />
                        </div>
                    </div>

                    {/* Confirm Password Field */}
                    <div>
                        <label 
                            htmlFor="confirmPassword" 
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors duration-700 mb-2"
                        >
                            Confirm Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500"/>
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type="password"
                                autoComplete="new-password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 
                                            rounded-xl focus:ring-red-500 focus:border-red-500 
                                            bg-gray-50 dark:bg-gray-700 dark:text-white 
                                            transition duration-500 shadow-inner hover:shadow-md"
                                disabled={isLoading}
                            />
                        </div>
                        {/* Error Message */}
                        {error && (
                            <p className={`mt-3 text-sm font-medium 
                                ${error.includes('Successful') ? 'text-green-500' : 'text-red-500'} 
                                dark:text-opacity-80 transition duration-500`}>
                                {error}
                            </p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full flex items-center justify-center space-x-2 
                                    px-6 py-3 border border-transparent text-lg font-bold 
                                    rounded-xl shadow-lg 
                                    text-white transition duration-300 
                                    transform hover:scale-[1.01] active:scale-[0.98] 
                                    ${isLoading 
                                        ? 'bg-red-400 dark:bg-red-500/70 cursor-not-allowed' 
                                        : 'bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 shadow-red-500/50 dark:shadow-red-400/30'
                                    }`}
                    >
                        {isLoading ? (
                            <>
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <span>Registering...</span>
                            </>
                        ) : (
                            <>
                                <UserPlus className="w-5 h-5" />
                                <span>Sign Up</span>
                            </>
                        )}
                    </button>
                </form>

                {/* --- FOOTER: Sign In Prompt --- */}
                <div className="mt-8 text-center border-t border-gray-200 dark:border-gray-700 pt-6">
                    <p className="text-gray-600 dark:text-gray-400">
                        Already have an account?
                    </p>
                    <button
                        onClick={handleSignInClick}
                        className="mt-2 flex items-center justify-center mx-auto space-x-2 
                                    text-red-600 dark:text-red-400 font-bold 
                                    hover:text-red-700 dark:hover:text-red-300 
                                    transition-colors duration-300 
                                    transform hover:scale-105"
                    >
                        <LogIn className="w-5 h-5" />
                        <span>Sign In here</span>
                    </button>
                </div>

            </div>
        </div>
    );
};

export default SignUpForm;