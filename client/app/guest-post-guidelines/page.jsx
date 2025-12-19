"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, ChevronDown, XCircle } from "lucide-react";

// app/guest-post-guidelines/page.jsx



const GuidelineSection = ({ title, children, isOpen, onClick }) => (
    <motion.div
        className="border border-gray-200 dark:border-gray-700 rounded-xl mb-4 bg-white dark:bg-gray-800 shadow-md"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
    >
        <button
            onClick={onClick}
            className="flex justify-between items-center w-full p-5 text-left font-semibold text-lg text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors rounded-t-xl"
        >
            {title}
            <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
            >
                <ChevronDown className="w-5 h-5 text-red-500" />
            </motion.div>
        </button>
        <motion.div
            initial={false}
            animate={{ height: isOpen ? "auto" : 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
        >
            <div className="p-5 pt-0 text-gray-600 dark:text-gray-300 border-t border-gray-100 dark:border-gray-700">
                {children}
            </div>
        </motion.div>
    </motion.div>
);


const GuestPostGuidelinesPage = () => {
    const [openIndex, setOpenIndex] = useState(null);
    const toggleSection = (index) => setOpenIndex(openIndex === index ? null : index);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-8 transition-colors duration-500">
            <header className="text-center mb-12 max-w-4xl mx-auto">
                <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
                    Guest Post Guidelines
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                    We welcome high-quality contributions! Follow these guidelines to ensure your submission is a great fit for our audience.
                </p>
            </header>

            <div className="max-w-3xl mx-auto">
                <GuidelineSection title="1. Content Requirements" isOpen={openIndex === 0} onClick={() => toggleSection(0)}>
                    <ul className="space-y-3 list-none">
                        <li className='flex items-start'><CheckCircle className="w-5 h-5 mr-2 mt-1 text-green-500 shrink-0" /> Must be 100% original and unpublished anywhere else.</li>
                        <li className='flex items-start'><CheckCircle className="w-5 h-5 mr-2 mt-1 text-green-500 shrink-0" /> Word count must be between 1,200 and 2,500 words.</li>
                        <li className='flex items-start'><XCircle className="w-5 h-5 mr-2 mt-1 text-red-500 shrink-0" /> No self-promotion in the body; one bio link is allowed.</li>
                    </ul>
                </GuidelineSection>

                <GuidelineSection title="2. Formatting & Style" isOpen={openIndex === 1} onClick={() => toggleSection(1)}>
                    <p>Use clear headings (`H2`, `H3`), short paragraphs, and bullet points. Maintain a professional yet engaging tone.</p>
                </GuidelineSection>
                
                <GuidelineSection title="3. How to Submit" isOpen={openIndex === 2} onClick={() => toggleSection(2)}>
                    <p>Please send your complete article draft (Google Doc link) and a short author bio to <strong className='text-red-500'>contribute@yourblog.com</strong>.</p>
                </GuidelineSection>
                
                <motion.div 
                    initial={{ scale: 0.9 }} 
                    animate={{ scale: 1 }} 
                    transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
                    className='mt-10 text-center p-6 bg-red-100 dark:bg-red-900/40 rounded-xl shadow-lg'
                >
                    <p className='text-xl font-bold text-gray-800 dark:text-gray-100'>Ready to Write?</p>
                    <a href="mailto:contribute@yourblog.com" className='mt-3 inline-block bg-red-600 text-white py-3 px-8 rounded-full font-semibold hover:bg-red-700 transition-colors transform hover:scale-105'>
                        Send Your Pitch Now
                    </a>
                </motion.div>

            </div>
        </div>
    );
};

export default GuestPostGuidelinesPage;