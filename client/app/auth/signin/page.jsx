"use client";
import React, { useState } from "react";
import { Lock, LogIn, Mail, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";

// Next.js App Router-এর জন্য useRouter hook import করা হলো

// A modern and theme-friendly component for the Sign-In form.
const SignInForm = () => {
    const router = useRouter(); // useRouter hook initialization
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    // Sign-in handler (your actual login API call goes here)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // --- Simulated API Call ---
        console.log("Signing in with:", { email, password });
        
        try {
            await new Promise(resolve => setTimeout(resolve, 1500)); // Simulation: 1.5 seconds loading
            
            if (email === 'test@example.com' && password === 'password') {
                // On success:
                console.log("Login successful! Redirecting...");
                // On success, you can redirect the user to the dashboard.
                // router.push('/dashboard'); 
                setError('Login Successful! (Simulated)');
            } else {
                // On failure:
                setError('Invalid email or password. Please try again.');
            }
        } catch (err) {
            setError('An error occurred during login. Please check your connection.');
        } finally {
            setIsLoading(false);
        }
    };
    
    // Handler for navigating to Sign-Up page
    const handleSignUpClick = (e) => {
        e.preventDefault();
        console.log("Navigating to Sign Up page...");
        // Navigating to the Sign Up page path: /auth/signup
        router.push('/auth/signup');
    };

    // Handler for Google Sign-In
    const handleGoogleSignIn = () => {
        console.log("Initiating Google Sign-In...");
        // This is where your actual Firebase/NextAuth/Google OAuth logic will go.
        setError('Google Sign-In initiated (Authentication logic goes here)');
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
                        Sign In
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">
                        Log in to your account
                    </p>
                </div>

                {/* --- FORM --- */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    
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
                                autoComplete="current-password"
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
                        {/* Error Message */}
                        {error && (
                            <p className={`mt-3 text-sm font-medium 
                                ${error.includes('Successful') || error.includes('initiated') ? 'text-green-500' : 'text-red-500'} 
                                dark:text-opacity-80 transition duration-500`}>
                                {error}
                            </p>
                        )}
                    </div>
                    
                    {/* Forgot Password Link (Optional but good for UI) */}
                    <div className="text-right">
                        <a 
                            href="#" 
                            className="text-sm font-medium text-red-600 hover:text-red-500 dark:text-red-400 dark:hover:text-red-300 transition-colors duration-300"
                        >
                            Forgot Password?
                        </a>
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
                                <span>Logging In...</span>
                            </>
                        ) : (
                            <>
                                <LogIn className="w-5 h-5" />
                                <span>Sign In</span>
                            </>
                        )}
                    </button>
                </form>

                {/* --- OR Divider --- */}
                <div className="flex items-center my-6">
                    <div className="flex-grow border-t border-gray-300 dark:border-gray-700"></div>
                    <span className="flex-shrink mx-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
                        OR
                    </span>
                    <div className="flex-grow border-t border-gray-300 dark:border-gray-700"></div>
                </div>

                {/* --- Google Sign-In Button --- */}
                <button
                    onClick={handleGoogleSignIn}
                    className="w-full flex items-center justify-center space-x-3 
                                px-6 py-3 border border-gray-300 dark:border-gray-600 
                                text-lg font-bold rounded-xl shadow-md 
                                text-gray-700 dark:text-white bg-white dark:bg-gray-700 
                                hover:bg-gray-50 dark:hover:bg-gray-600 transition duration-300 
                                transform hover:scale-[1.01] active:scale-[0.98]"
                    >
                    {/* Google Logo SVG (Inline) */}
                    <svg viewBox="0 0 48 48" className="w-6 h-6">
                        <path fill="#FFC107" d="M43.61 20.08c0-.7-.06-1.37-.18-2.03H24v3.83h10.74c-.45 2.37-2.16 4.36-4.99 5.82v3.01h3.84c2.25-2.09 3.56-5.18 3.56-8.83z"></path>
                        <path fill="#FF3D00" d="M24 44c5.07 0 9.38-1.68 12.5-4.57l-3.84-3.01c-2.14 1.45-4.88 2.3-8.66 2.3-6.68 0-12.33-4.49-14.37-10.51h-3.9v3.01C7.8 39.42 15.34 44 24 44z"></path>
                        <path fill="#4CAF50" d="M9.63 29.58c-.37-1.11-.58-2.3-.58-3.58s.21-2.47.58-3.58v-3.01h-3.9c-.83 1.63-1.32 3.48-1.32 5.06s.49 3.43 1.32 5.06L9.63 29.58z"></path>
                        <path fill="#1976D2" d="M24 10.17c2.92 0 5.53 1.01 7.6 2.96L35.8 9.9c-3.12-2.88-7.43-4.57-11.8-4.57-8.66 0-16.19 4.58-20.27 10.76l3.9 3.01c2.04-6.02 7.69-10.51 14.37-10.51z"></path>
                    </svg>
                    <span>Continue with Google</span>
                </button>

                {/* --- FOOTER: Sign Up Prompt --- */}
                <div className="mt-8 text-center border-t border-gray-200 dark:border-gray-700 pt-6">
                    <p className="text-gray-600 dark:text-gray-400">
                        Don't have an account?
                    </p>
                    <button
                        onClick={handleSignUpClick}
                        className="mt-2 flex items-center justify-center mx-auto space-x-2 
                                    text-red-600 dark:text-red-400 font-bold 
                                    hover:text-red-700 dark:hover:text-red-300 
                                    transition-colors duration-300 
                                    transform hover:scale-105"
                    >
                        <UserPlus className="w-5 h-5" />
                        <span>Create Your Account (Sign Up)</span>
                    </button>
                </div>

            </div>
        </div>
    );
};

export default SignInForm;