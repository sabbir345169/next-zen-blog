"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

// components/ThemeContext.jsx (আপনার দেওয়া কোড ফিক্সড)


// 1. Context তৈরি
const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} }); // ডিফল্ট ভ্যালু যোগ করা ভালো

// 2. Provider কম্পোনেন্ট
export const ThemeProvider = ({ children }) => {
  // প্রাথমিক অবস্থায় undefined সেট করা হয়েছে যাতে SSR এ সমস্যা না হয়
  const [theme, setTheme] = useState(undefined); 

  // --- Theme Initializer: লোকাল স্টোরেজ থেকে থিম লোড করে ---
  useEffect(() => {
    // Component Mount হওয়ার পর localStorage থেকে থিম লোড করা (শুধুমাত্র ক্লায়েন্ট)
    if (typeof window !== 'undefined') {
      const initialTheme = localStorage.getItem('theme') || 'light';
      // প্রথমবার মাউন্ট হওয়ার সময় এটি সার্ভার থেকে আসা "light" বা 'undefined'-এর সাথে মেলে না, 
      // কিন্তু undefined সেট করে পরে পরিবর্তন করায় হাইড্রে'শন মিসম্যাচ এড়ানো যায়।
      setTheme(initialTheme);
    }
  }, []);

  // --- Theme Changer Effect: DOM এবং লোকাল স্টোরেজ আপডেট করে ---
  useEffect(() => {
    // শুধুমাত্র যখন theme state সেট হবে (undefined না থাকবে) তখন effect রান করবে
    if (theme === undefined) return; 

    const root = window.document.documentElement; // <html> ট্যাগ
    
    // লোকাল স্টোরেজে থিম সেভ করা
    localStorage.setItem('theme', theme);

    // ✅ Hydration Fix: ম্যানুয়ালি <html> ট্যাগকে আপডেট করা
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]); // theme পরিবর্তন হলে এই effect কাজ করবে

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  
  // theme state undefined থাকলে (অর্থাৎ Hydration শেষ না হলে) UI রেন্ডার করবে না
  // এটি একটি চমৎকার ফিক্স! এটি যতক্ষণ না ক্লায়েন্ট থিম জানতে পারছে, ততক্ষণ রেন্ডার থামিয়ে রাখে।
  if (theme === undefined) {
    // আপনি চাইলে লোডিং স্পিনার দেখাতে পারেন, তবে null সবচেয়ে দ্রুত ফিক্স
    return null; 
  }

  // Hydration সম্পূর্ণ হলে UI রেন্ডার করা হবে
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3. Custom Hook to use the theme
export const useTheme = () => useContext(ThemeContext);