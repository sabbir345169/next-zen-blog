"use client";
import Link from "next/link";
import React, { useState } from "react";
import { ChevronDown, FileText, Globe, HelpCircle, Shield, Zap } from "lucide-react";

// Section Card Component (with hover effect)
const TermsSectionCard = ({ title, children, icon: Icon, defaultOpen = false }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl transition-all duration-500 ease-in-out hover:shadow-2xl hover:scale-[1.005] overflow-hidden border border-gray-200 dark:border-gray-700">
            <button
                className="w-full flex justify-between items-center p-6 md:p-8 text-left focus:outline-none transition-colors duration-300 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex items-center">
                    <Icon className="w-7 h-7 mr-4 text-red-600 dark:text-green-400" />
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                        {title}
                    </h2>
                </div>
                <ChevronDown className={`w-6 h-6 text-gray-500 transition-transform duration-300 ${isOpen ? "transform rotate-180" : ""}`} />
            </button>
            
            <div 
                className={`px-6 md:px-8 py-0 transition-all duration-500 overflow-hidden ${isOpen ? 'max-h-screen pt-4 pb-8' : 'max-h-0'}`}
                style={{ maxHeight: isOpen ? '1000px' : '0' }} // A hardcoded max-height for smooth transition
            >
                <div className="text-gray-700 dark:text-gray-300 space-y-4 text-base md:text-lg leading-relaxed">
                    {children}
                </div>
            </div>
        </div>
    );
};


const TermsOfServicePage = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-700 py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header Section */}
                <header className="text-center mb-16 p-8 md:p-12 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border-b-8 border-red-600 dark:border-green-500 transform transition duration-500 hover:scale-[1.005]">
                    <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4">
                        Terms of Service
                    </h1>
                    <p className="mt-4 text-xl md:text-2xl text-gray-600 dark:text-gray-400 font-medium">
                        Your agreement with Blog-App. Please read carefully.
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                        Last Updated: October 4, 2025
                    </p>
                </header>

                {/* Main Content Sections */}
                <section className="space-y-8">

                    <TermsSectionCard title="1. Acceptance of Terms" icon={Globe} defaultOpen>
                        <p>By accessing or using the Blog-App website ("Service"), you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part of the terms, then you may not access the Service.</p>
                        <p className="font-semibold text-red-600 dark:text-green-400">Your continued use of the Service signifies your acceptance of these Terms.</p>
                    </TermsSectionCard>
                    
                    <TermsSectionCard title="2. User Obligations" icon={FileText}>
                        <p>You agree not to use the Service in any way that violates any applicable local, national, or international law. You must not submit any content that is defamatory, obscene, harassing, or otherwise objectionable.</p>
                        <p>Users are solely responsible for all content they submit to the Service. We reserve the right to remove any content without prior notice.</p>
                    </TermsSectionCard>

                    <TermsSectionCard title="3. Intellectual Property Rights" icon={Zap}>
                        <p>The Service and its original content, features, and functionality are and will remain the exclusive property of Blog-App and its licensors.</p>
                        <p>User-generated content remains the property of the user, who grants Blog-App a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, publish, and distribute such content.</p>
                    </TermsSectionCard>

                    <TermsSectionCard title="4. Termination" icon={Shield}>
                        <p>We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
                        <p>All provisions of the Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity and limitations of liability.</p>
                    </TermsSectionCard>

                    <TermsSectionCard title="5. Governing Law" icon={HelpCircle}>
                        <p>These Terms shall be governed and construed in accordance with the laws of [Your Jurisdiction], without regard to its conflict of law provisions.</p>
                        <p>Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.</p>
                    </TermsSectionCard>
                </section>
                
                {/* CTA / Final Note */}
                <div className="mt-16 text-center p-8 bg-red-100 dark:bg-green-900/30 rounded-2xl shadow-inner border border-red-300 dark:border-green-700 transition duration-500">
                    <h3 className="text-3xl font-bold text-red-700 dark:text-green-400 mb-3">Questions?</h3>
                    <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                        If you have any questions about these Terms, please reach out to us.
                    </p>
                    <Link 
                        href="/contact"
                        className="inline-flex items-center px-8 py-3 bg-red-600 text-white font-bold rounded-full shadow-lg transition duration-300 transform hover:scale-105 hover:bg-red-700 dark:bg-green-500 dark:hover:bg-green-600 dark:text-gray-900"
                    >
                        Contact Us Today
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default TermsOfServicePage;
