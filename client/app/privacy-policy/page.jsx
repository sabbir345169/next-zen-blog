"use client";
import React, { useState } from "react";

const PrivacyPolicyPage = () => {
    // Accordion State Management: null means all closed. Holds the key of the open section.
    const [openSection, setOpenSection] = useState(null); 

    const toggleSection = (key) => {
        // যদি একই সেকশন আবার ক্লিক করা হয়, তাহলে সেটি বন্ধ হয়ে যাবে (null)
        setOpenSection(openSection === key ? null : key);
    };

    const policySections = [
        {
            key: 'information',
            title: '1. Information We Collect',
            content: "We collect information you provide directly to us, such as your name, email address, and any messages or comments when you subscribe, contact us, or participate in discussions. We also automatically collect information about your usage of our blog, including IP address, browser type, operating system, and pages viewed, using cookies and similar tracking technologies."
        },
        {
            key: 'use',
            title: '2. How We Use Your Information',
            content: "The information we collect is used to: provide, maintain, and improve our services; personalize and enhance your experience; send you technical notices, updates, security alerts, and support messages; communicate with you about products, services, offers, and promotions; and monitor and analyze trends, usage, and activities in connection with our blog."
        },
        {
            key: 'sharing',
            title: '3. Sharing of Information',
            content: "We do not sell, rent, or trade your Personal Information to third parties. We may share information with third-party vendors, consultants, and other service providers who need access to such information to carry out work on our behalf (e.g., analytics services, hosting providers). We may also disclose information if required by law or in the good faith belief that such action is necessary to comply with legal obligations."
        },
        {
            key: 'security',
            title: '4. Data Security',
            content: "We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction. However, please be aware that no security measures are perfect or impenetrable, and we cannot guarantee the absolute security of your information."
        },
        {
            key: 'changes',
            title: '5. Changes to the Policy',
            content: "We may change this Privacy Policy from time to time. If we make changes, we will notify you by revising the date at the top of the policy and, in some cases, we may provide you with additional notice (such as adding a statement to our homepage or sending you an email notification). We encourage you to review the Privacy Policy whenever you access the Services or otherwise interact with us to stay informed about our information practices."
        },
    ];

    // রিয়্যাক্ট কম্পোনেন্ট যা প্রতিটি অ্যাকর্ডিয়ন আইটেম রেন্ডার করবে
    const AccordionItem = ({ section }) => {
        const isOpen = openSection === section.key;
        return (
            <div className="border-b border-gray-200 dark:border-gray-700">
                <button
                    className="flex justify-between items-center w-full p-4 text-left font-semibold text-lg text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition duration-150"
                    onClick={() => toggleSection(section.key)}
                    aria-expanded={isOpen}
                    aria-controls={`content-${section.key}`}
                >
                    {section.title}
                    <span className="text-xl transform transition-transform duration-300">
                        {isOpen ? '−' : '+'}
                    </span>
                </button>
                <div 
                    id={`content-${section.key}`}
                    // Tailwind CSS ব্যবহার করে max-height ও opacity এর মাধ্যমে smooth transition তৈরি করা হয়েছে
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 p-4' : 'max-h-0 opacity-0 p-0'}`}
                >
                    <p className="text-gray-600 dark:text-gray-400">
                        {section.content}
                    </p>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-2xl">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 text-center">
                    Privacy Policy
                </h1>
                <p className="text-center text-gray-500 dark:text-gray-400 mb-8 text-sm">
                    Last updated: October 4, 2025
                </p>

                {/* Main Accordion Container */}
                <div className="bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden">
                    {policySections.map(section => (
                        <AccordionItem key={section.key} section={section} />
                    ))}
                </div>

                <div className="mt-8 p-4 bg-red-50 dark:bg-gray-700 rounded-lg text-center">
                    <h3 className="text-xl font-bold text-red-700 dark:text-green-400 mb-2">Questions?</h3>
                    <p className="text-gray-700 dark:text-gray-300">
                        If you have any questions about this Privacy Policy, please contact us via our <a href="/contact" className="text-red-600 dark:text-green-400 hover:underline font-medium">Contact Us page</a>.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;
