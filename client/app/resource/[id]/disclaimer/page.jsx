"use client";
import React from "react";

// Animated Section Card
const DisclaimerCard = ({ title, content, icon }) => (
    <div className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg border-l-4 border-red-500 dark:border-green-400 transform hover:shadow-xl transition duration-500 hover:scale-[1.01]">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 flex items-center">
            <span className="text-3xl mr-3">{icon}</span>
            {title}
        </h3>
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">{content}</p>
    </div>
);

const DisclaimerPage = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16 transition-colors duration-700">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <header className="text-center mb-12 p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border-b-4 border-red-500 dark:border-green-400 transform hover:scale-[1.01] transition duration-500">
                    <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white leading-tight">
                        Disclaimer
                    </h1>
                    <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
                        Important information regarding the content and use of our website.
                    </p>
                </header>

                {/* Main Content */}
                <section className="space-y-8">
                    
                    {/* General Disclaimer */}
                    <DisclaimerCard
                        icon="💡"
                        title="General Information"
                        content="All information published on the Blog-App website is for general informational purposes only. While we strive to ensure the information is accurate and up-to-date, we make no warranties about the completeness, reliability, or suitability of the content. Any action you take upon the information on this website is strictly at your own risk."
                    />
                    
                    {/* Professional Advice */}
                    <DisclaimerCard
                        icon="⚖️"
                        title="No Professional Advice"
                        content="The content provided on this site is not intended to be a substitute for professional legal, financial, or technical advice. Always seek the advice of a qualified professional in the respective field before making any significant decisions based on the information provided here."
                    />

                    {/* External Links */}
                    <DisclaimerCard
                        icon="🔗"
                        title="External Links Disclaimer"
                        content="Our website may contain links to external websites that are not provided or maintained by or in any way affiliated with Blog-App. We do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites."
                    />

                    {/* Affiliate Disclaimer */}
                    <DisclaimerCard
                        icon="💰"
                        title="Affiliate Disclosure"
                        content="Some of the links on this website are 'affiliate links.' This means if you click on the link and purchase the item, we will receive an affiliate commission. This disclosure is provided in accordance with the U.S. Federal Trade Commission’s 16 CFR § 255.5: Guides Concerning the Use of Endorsements and Testimonials in Advertising."
                    />
                
                </section>
                
                {/* Contact CTA */}
                <div className="mt-12 p-8 bg-red-500 dark:bg-green-500 rounded-2xl shadow-xl text-center transform hover:scale-[1.01] transition duration-500">
                    <p className="text-lg text-white font-semibold">If you have any questions regarding this disclaimer, please contact us.</p>
                    <a 
                        href="/contact" 
                        className="inline-block mt-4 px-6 py-2 bg-white text-red-500 dark:text-green-500 font-bold rounded-full shadow-lg hover:bg-gray-100 dark:hover:bg-gray-100 transform hover:scale-105 transition duration-300"
                    >
                        Contact Page
                    </a>
                </div>

            </div>
        </div>
    );
};

export default DisclaimerPage;
