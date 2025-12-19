"use client";
import React, { useEffect, useState } from "react";
import { initializeApp } from "firebase/app";
import { Lock, LogIn, Mail, User, UserPlus } from "lucide-react";
// import { useRouter } from "next/navigation"; // Next.js useRouter removed for compatibility

// --- Firebase Modules (Standard NPM Package Name ব্যবহার করা হলো) ---
import { 
    getAuth, 
    signInWithPopup, 
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithCustomToken,
    signInAnonymously,
    createUserWithEmailAndPassword // <--- ইমেইল/পাসওয়ার্ড রেজিস্ট্রেশন এর জন্য যোগ করা হলো
} from 'firebase/auth';
import { 
    getFirestore, 
    doc, 
    setDoc
} from 'firebase/firestore';

// --- Firebase Configuration ---
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

// ইউজার কর্তৃক প্রদত্ত কনফিগারেশন
// (আপনার স্ক্রিনশট অনুযায়ী কনফিগারেশন রাখা হলো)
const userProvidedFirebaseConfig = {
    apiKey: "AIzaSyB6bdPjPqP1a2whwnnZLhG5oRXl5PHWAik",
    authDomain: "my-blog-app-9a31e.firebaseapp.com",
    projectId: "my-blog-app-9a31e",
    storageBucket: "my-blog-app-9a31e.firebasestorage.app",
    messagingSenderId: "108330691544",
    appId: "1:108330691544:web:5f5467a9b397d17d32e0ad",
    measurementId: "G-DDFSEC00TT"
};

const firebaseConfig = (() => {
    try {
        // Canvas Environment-এর কনফিগারেশন ব্যবহার করা হলো 
        return typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : userProvidedFirebaseConfig;
    } catch (e) {
        console.warn("Canvas config parsing failed. Using user-provided config.");
        return userProvidedFirebaseConfig;
    }
})();

const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

// Sign-Up ফর্ম কম্পোনেন্ট
const SignUpForm = () => {
    // useRouter hook removed. Using window.location.href for navigation.
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [auth, setAuth] = useState(null);
    const [db, setDb] = useState(null);
    const [userId, setUserId] = useState(null);
    const [isAuthReady, setIsAuthReady] = useState(false);
    
    // Firebase পরিষেবাগুলো শুরু করা এবং ইউজার অথেন্টিকেশন নিশ্চিত করা
    useEffect(() => {
        let unsubscribe = () => {};
        
        try {
            console.log("Firebase Initialization started.");
            const app = initializeApp(firebaseConfig);
            const authInstance = getAuth(app);
            const dbInstance = getFirestore(app);
            setAuth(authInstance);
            setDb(dbInstance);

            // অথেন্টিকেশন স্টেট পরিবর্তন পর্যবেক্ষণ
            unsubscribe = onAuthStateChanged(authInstance, async (user) => {
                if (!user) {
                    // টোকেন ব্যবহার করে বা বেনামে লগ ইন করার চেষ্টা
                    try {
                        if (initialAuthToken) {
                            await signInWithCustomToken(authInstance, initialAuthToken);
                        } else {
                            // এই লাইনটিই আপনার error message-এর সাথে সম্পর্কিত ছিল, 
                            // কিন্তু এটি শুধুমাত্র প্রাথমিক Auth চেক।
                            await signInAnonymously(authInstance); 
                        }
                    } catch(e) {
                        // শুধুমাত্র প্রাথমিক লগইন ব্যর্থতার জন্য কনসোল লগ
                        console.error("Initial sign-in failed:", e);
                    }
                }
                
                setUserId(authInstance.currentUser?.uid || null);
                setIsAuthReady(true);
            });

        } catch (e) {
            console.error("Firebase শুরু করতে সমস্যা:", e);
            setError("Firebase শুরু করা যায়নি। আপনার API Key চেক করুন।");
        }

        return () => unsubscribe();
    }, []);


    // সফল সাইন-আপ বা সাইন-ইন-এর পরে ব্যবহারকারীর ডেটা সংরক্ষণ করা
    const saveUserData = async (user, method = 'email/password') => {
        if (!db || !user) return;
        
        // Firestore-এ ডেটা সংরক্ষণের জন্য পাথ (Private Data)
        const userDocRef = doc(db, 'artifacts', appId, 'users', user.uid, 'profile', 'data');
        
        try {
            await setDoc(userDocRef, {
                uid: user.uid,
                email: user.email || 'N/A',
                displayName: user.displayName || name || 'New User',
                signUpMethod: user.providerData.length > 0 ? user.providerData[0].providerId : method,
                createdAt: new Date().toISOString(),
            }, { merge: true });

            console.log("ব্যবহারকারীর ডেটা সফলভাবে সংরক্ষিত হয়েছে!");
            
            // সফলভাবে লগ ইন বা সাইন আপের পর ড্যাশবোর্ডে রিডাইরেক্ট করা
            // Window location ব্যবহার করা হলো
            window.location.href = '/'; 

        } catch (e) {
            console.error("ব্যবহারকারীর ডেটা সংরক্ষণে ত্রুটি:", e);
            // ডেটাবেস এরর হলেও ইউজারকে লগইন অবস্থায় রাখা হলো
        }
    };


    // ইমেইল/পাসওয়ার্ড সাইন-আপ হ্যান্ডলার (আসল লজিক)
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!auth || !isAuthReady) {
            setError("অথেন্টিকেশন সার্ভিস প্রস্তুত নয়। অপেক্ষা করুন।");
            return;
        }

        setError('');
        
        if (password !== confirmPassword) {
            setError('পাসওয়ার্ড দুটি মিলছে না।');
            return;
        }

        setIsLoading(true);

        try {
            // Firebase-এ নতুন ইউজার তৈরি করা
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            
            // ডেটাবেসে ব্যবহারকারীর তথ্য সংরক্ষণ
            await saveUserData(user, 'email/password');
            
            setError('রেজিস্ট্রেশন সফল! আপনাকে ড্যাশবোর্ডে নিয়ে যাওয়া হচ্ছে...');

        } catch (err) {
            console.error("ইমেইল/পাসওয়ার্ড সাইন আপে ত্রুটি:", err);
            // Firebase এরর কোড অনুযায়ী মেসেজ দেখানো
            let userMessage = 'রেজিস্ট্রেশন ব্যর্থ।';
            if (err.code === 'auth/email-already-in-use') {
                userMessage = 'এই ইমেইলটি ইতিমধ্যে ব্যবহৃত হয়েছে। সাইন ইন করুন।';
            } else if (err.code === 'auth/invalid-email') {
                userMessage = 'অনুগ্রহ করে একটি বৈধ ইমেইল দিন।';
            } else if (err.code === 'auth/weak-password') {
                userMessage = 'পাসওয়ার্ডটি অন্তত ৬ অক্ষরের হতে হবে।';
            } else if (err.message) {
                 userMessage += ` (${err.message})`;
            }
            setError(userMessage);

        } finally {
            setIsLoading(false);
        }
    };
    
    // সাইন-ইন পেজে যাওয়ার জন্য হ্যান্ডলার
    const handleSignInClick = (e) => {
        e.preventDefault();
        // Window location ব্যবহার করা হলো
        window.location.href = '/auth/signin';
    };

    // --- Google Sign-Up Handler (মূল ফাংশন) ---
    const handleGoogleSignUp = async () => {
        if (!auth || !isAuthReady) {
            setError("অথেন্টিকেশন সার্ভিস প্রস্তুত নয়। অপেক্ষা করুন।");
            return;
        }

        setIsLoading(true);
        setError('');
        console.log("Firebase দিয়ে Google সাইন আপ শুরু হচ্ছে...");
        
        try {
            const provider = new GoogleAuthProvider();
            
            // পপ-আপ উইন্ডোর মাধ্যমে লগ ইন
            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            console.log("Google সাইন আপ সফল, ইউজার আইডি:", user.uid);
            
            // ডেটাবেসে ব্যবহারকারীর তথ্য সংরক্ষণ
            await saveUserData(user, 'google.com');

            // saveUserData ফাংশন সফলভাবে নেভিগেট করবে
            setError(`Google সাইন আপ/লগ ইন সফল!`);

        } catch (error) {
            console.error("Google সাইন আপে ত্রুটি:", error);
            let userMessage = 'Google Sign-up/লগ ইন ব্যর্থ।';

            if (error.code === 'auth/popup-closed-by-user') {
                userMessage = 'ব্যবহারকারী দ্বারা অথেন্টিকেশন বাতিল করা হয়েছে।';
            } else if (error.code === 'auth/unauthorized-domain' || error.code === 'auth/configuration-not-found') {
                 // এই মেসেজটি আপনার সমস্যার জন্য সবচেয়ে প্রাসঙ্গিক
                 userMessage = 'Google সাইন আপ ব্যর্থ। এই এনভায়রনমেন্টে (আইফ্রেম) পপ-আপ অথেন্টিকেশন কাজ নাও করতে পারে। অনুগ্রহ করে ইমেইল/পাসওয়ার্ড পদ্ধতি ব্যবহার করুন।';
            } else if (error.message) {
                 userMessage += ` (${error.message})`;
            }
            setError(userMessage);

        } finally {
            setIsLoading(false);
        }
    };

    const isProcessing = isLoading || !isAuthReady;

    return (
        <div className="min-h-screen flex items-center justify-center p-4 
                        bg-gray-100 dark:bg-gray-900 transition-colors duration-700">

            {/* Debug/Multi-user context-এর জন্য ইউজার আইডি দেখানো হলো */}
            {userId && isAuthReady && (
                <div className="absolute top-4 right-4 text-sm bg-green-100 text-green-800 p-2 rounded-lg dark:bg-green-800 dark:text-green-100 shadow-md">
                    UID: {userId}
                </div>
            )}
            
            <div className="w-full max-w-md p-8 sm:p-10 
                            bg-white dark:bg-gray-800 
                            rounded-3xl shadow-2xl 
                            transform transition-all duration-700 
                            hover:shadow-red-500/30 dark:hover:shadow-red-500/40">
                
                {/* --- HEADER --- */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white transition-colors duration-700">
                        নতুন অ্যাকাউন্ট তৈরি করুন
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">
                        আমাদের কমিউনিটিতে যোগ দিন
                    </p>
                </div>

                {/* --- Google Sign-Up Button --- */}
                <button
                    onClick={handleGoogleSignUp}
                    disabled={isProcessing}
                    className={`w-full flex items-center justify-center space-x-3 
                                px-6 py-3 border border-gray-300 
                                text-lg font-bold rounded-xl shadow-md 
                                text-gray-700 dark:text-white bg-white dark:bg-gray-700 
                                transition duration-300 transform hover:scale-[1.01] active:scale-[0.98]
                                ${isProcessing ? 'opacity-60 cursor-not-allowed' : 'hover:bg-gray-50 dark:hover:bg-gray-600'}`}
                    >
                    {isProcessing ? (
                        <>
                            <svg className="animate-spin h-5 w-5 text-gray-700 dark:text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span>প্রক্রিয়াকরণ চলছে...</span>
                        </>
                    ) : (
                        <>
                            {/* Google Logo SVG (Inline) */}
                            <svg viewBox="0 0 48 48" className="w-6 h-6">
                                <path fill="#FFC107" d="M43.61 20.08c0-.7-.06-1.37-.18-2.03H24v3.83h10.74c-.45 2.37-2.16 4.36-4.99 5.82v3.01h3.84c2.25-2.09 3.56-5.18 3.56-8.83z"></path>
                                <path fill="#FF3D00" d="M24 44c5.07 0 9.38-1.68 12.5-4.57l-3.84-3.01c-2.14 1.45-4.88 2.3-8.66 2.3-6.68 0-12.33-4.49-14.37-10.51h-3.9v3.01C7.8 39.42 15.34 44 24 44z"></path>
                                <path fill="#4CAF50" d="M9.63 29.58c-.37-1.11-.58-2.3-.58-3.58s.21-2.47.58-3.58v-3.01h-3.9c-.83 1.63-1.32 3.48-1.32 5.06s.49 3.43 1.32 5.06L9.63 29.58z"></path>
                                <path fill="#1976D2" d="M24 10.17c2.92 0 5.53 1.01 7.6 2.96L35.8 9.9c-3.12-2.88-7.43-4.57-11.8-4.57-8.66 0-16.19 4.58-20.27 10.76l3.9 3.01c2.04-6.02 7.69-10.51 14.37-10.51z"></path>
                            </svg>
                            <span>Google দিয়ে সাইন আপ করুন</span>
                        </>
                    )}
                </button>


                {/* --- OR Divider --- */}
                <div className="flex items-center my-6">
                    <div className="flex-grow border-t border-gray-300 dark:border-gray-700"></div>
                    <span className="flex-shrink mx-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
                        অথবা ইমেইল ব্যবহার করুন
                    </span>
                    <div className="flex-grow border-t border-gray-300 dark:border-gray-700"></div>
                </div>

                {/* --- FORM (Email/Password) --- */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Name Field */}
                    <div>
                        <label 
                            htmlFor="name" 
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors duration-700 mb-2"
                        >
                            আপনার নাম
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
                                placeholder="আপনার পুরো নাম"
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 
                                            rounded-xl focus:ring-red-500 focus:border-red-500 
                                            bg-gray-50 dark:bg-gray-700 dark:text-white 
                                            transition duration-500 shadow-inner hover:shadow-md"
                                disabled={isProcessing}
                            />
                        </div>
                    </div>

                    {/* Email Field */}
                    <div>
                        <label 
                            htmlFor="email" 
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors duration-700 mb-2"
                        >
                            ইমেইল অ্যাড্রেস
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
                                disabled={isProcessing}
                            />
                        </div>
                    </div>
                    {/* Password Field */}
                    <div>
                        <label 
                            htmlFor="password" 
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors duration-700 mb-2"
                        >
                            পাসওয়ার্ড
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
                                disabled={isProcessing}
                            />
                        </div>
                    </div>

                    {/* Confirm Password Field */}
                    <div>
                        <label 
                            htmlFor="confirmPassword" 
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors duration-700 mb-2"
                        >
                            পাসওয়ার্ড নিশ্চিত করুন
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
                                disabled={isProcessing}
                            />
                        </div>
                        {/* Error Message */}
                        {error && (
                            <p className={`mt-3 text-sm font-medium 
                                ${error.includes('সফল') ? 'text-green-500' : 'text-red-500'} 
                                dark:text-opacity-80 transition duration-500`}>
                                {error}
                            </p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isProcessing}
                        className={`w-full flex items-center justify-center space-x-2 
                                    px-6 py-3 border border-transparent text-lg font-bold 
                                    rounded-xl shadow-lg 
                                    text-white transition duration-300 
                                    transform hover:scale-[1.01] active:scale-[0.98] 
                                    ${isProcessing 
                                        ? 'bg-red-400 dark:bg-red-500/70 cursor-not-allowed' 
                                        : 'bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 shadow-red-500/50 dark:shadow-red-400/30'
                                    }`}
                    >
                        {isProcessing ? (
                            <>
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <span>রেজিস্ট্রেশন চলছে...</span>
                            </>
                        ) : (
                            <>
                                <UserPlus className="w-5 h-5" />
                                <span>সাইন আপ</span>
                            </>
                        )}
                    </button>
                </form>

                {/* --- FOOTER: Sign In Prompt --- */}
                <div className="mt-8 text-center border-t border-gray-200 dark:border-gray-700 pt-6">
                    <p className="text-gray-600 dark:text-gray-400">
                        ইতিমধ্যে একটি অ্যাকাউন্ট আছে?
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
                        <span>সাইন ইন করুন</span>
                    </button>
                </div>

            </div>
        </div>
    );
};

export default SignUpForm;