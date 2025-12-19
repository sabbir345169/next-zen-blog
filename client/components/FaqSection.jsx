"use client";
import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FaqSection = ({ faqs }) => {
    // State to manage which FAQ item is open
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFaq = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="mt-12">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6 border-b-2 border-red-500 pb-2">
                Frequently Asked Questions
            </h2>
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div 
                        key={faq.frontendId || index} 
                        className="border border-gray-200 dark:border-gray-700 rounded-xl shadow-md overflow-hidden"
                    >
                        <button
                            className="w-full p-4 flex justify-between items-center text-left bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                            onClick={() => toggleFaq(index)}
                        >
                            <span className="text-lg font-semibold text-gray-900 dark:text-white">
                                {faq.question}
                            </span>
                            {openIndex === index ? (
                                <ChevronUp className="w-5 h-5 text-red-500" />
                            ) : (
                                <ChevronDown className="w-5 h-5 text-red-500" />
                            )}
                        </button>
                        {openIndex === index && (
                            <div className="p-4 pt-0 bg-gray-50 dark:bg-gray-900/50 text-gray-700 dark:text-gray-300">
                                {/* Use dangerouslySetInnerHTML for rich text answers */}
                                <div dangerouslySetInnerHTML={{ __html: faq.answer }} />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FaqSection;