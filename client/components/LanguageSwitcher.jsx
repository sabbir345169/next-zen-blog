"use client";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

// components/LanguageSwitcher.jsx


const LanguageSwitcher = () => {
  // Next.js Router
  const router = useRouter();
  
  // বর্তমান URL পাথ (যেমন: /en/technology/ai-ml)
  const pathname = usePathname(); 

  // আপনার next.config.mjs ফাইলে সেট করা ভাষাগুলো
  const locales = ['en', 'fr', 'es', 'de', 'bn']; 
  
  // বর্তমান active language (URL থেকে প্রথম স্যাগমেন্ট)
  // App Router-এ এটি সাধারণত প্রথম / (slash)-এর পরে থাকে।
  const currentLocale = pathname.split('/')[1] || 'en'; 

  // ভাষা পরিবর্তনের লজিক
  const handleLanguageChange = (event) => {
    const newLocale = event.target.value;
    
    // 1. বর্তমান পাথ থেকে ভাষার অংশটি সরিয়ে নতুন ভাষা যোগ করা।
    // যেমন: /en/about-us থেকে /about-us
    const newPath = pathname.replace(`/${currentLocale}`, '');
    
    // 2. নতুন ভাষায় নেভিগেট করা
    // router.push() ব্যবহার করলে সরাসরি নতুন ভাষায় নেভিগেট হবে।
    // উদাহরণ: /fr/about-us
    router.push(`/${newLocale}${newPath}`); 
  };

  return (
    <select 
      onChange={handleLanguageChange} 
      defaultValue={currentLocale} // বর্তমানে থাকা ভাষাটি সিলেক্টেড থাকবে
      style={{
        padding: '5px 10px',
        borderRadius: '5px',
        border: '1px solid #ccc',
        cursor: 'pointer'
      }}
    >
      {locales.map((lang) => (
        <option key={lang} value={lang}>
          {lang.toUpperCase()}
        </option>
      ))}
    </select>
  );
};

export default LanguageSwitcher;