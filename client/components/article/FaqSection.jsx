"use client";
import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

// FaqSection.jsx

// DUMMY DATA রিমুভ করা হলো, কারণ ডেটা প্রপস হিসেবে আসবে।
// const initialFaqs = [
//     { question: "আর্টিকেল এবং ব্লগের মধ্যে পার্থক্য কী?", answer: "ব্লগ পোস্ট সাধারণত ব্যক্তিগত বা অনানুষ্ঠানিক হয়, যেখানে আর্টিকেলগুলি গবেষণাভিত্তিক, আনুষ্ঠানিক এবং গভীর বিশ্লেষণমূলক হয়।" },
//     { question: "মনিটাইজেশনের জন্য কতগুলো অ্যাড স্লট ব্যবহার করা উচিত?", answer: "ব্যবহারকারীর অভিজ্ঞতা ঠিক রেখে সাধারণত প্রতি ৫০০-৭০০ শব্দে একটি অ্যাড স্লট ব্যবহার করা ভালো। অতিরিক্ত বিজ্ঞাপন ব্যবহারকারীকে বিরক্ত করতে পারে।" },
// ];

// 'faqs' প্রপস-কে সরাসরি ব্যবহার করা হয়েছে। যদি `faqEntries` প্রপস হিসেবে আসে, তবে
// আমরা ফাংশন সিগনেচার পরিবর্তন করে এটিকে আরও স্পষ্ট করতে পারি:
const FaqSection = ({ faqEntries = [], className = "" }) => {
    // প্রপসের নাম faqEntries ব্যবহার করা হলো
    const faqs = faqEntries; 
    
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFaq = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    // যদি কোনো FAQ না থাকে, তাহলে কিছুই রেন্ডার হবে না
    if (faqs.length === 0) return null;

    return (
        <div className={`p-6 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-red-200 dark:border-red-700 ${className}`}>
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b pb-3 border-red-500">
                FAQs (সচরাচর জিজ্ঞাসা)
            </h2>
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div key={faq.frontendId || index} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden transition-all duration-300">
                        <button 
                            onClick={() => toggleFaq(index)}
                            className="w-full flex justify-between items-center p-4 text-left font-semibold text-lg text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-700 hover:bg-red-50 dark:hover:bg-gray-700/70 transition duration-300 focus:outline-none"
                        >
                            {faq.question}
                            {activeIndex === index ? (
                                <ChevronUp className="w-5 h-5 text-red-500" />
                            ) : (
                                <ChevronDown className="w-5 h-5 text-red-500" />
                            )}
                        </button>
                        {activeIndex === index && (
                            <div className="p-4 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 transition-all duration-500 ease-in-out border-t border-gray-200 dark:border-gray-700">
                                <p>{faq.answer}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FaqSection;