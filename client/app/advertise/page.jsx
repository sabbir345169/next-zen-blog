"use client";
import { motion } from "framer-motion";

// Mock data for audience metrics
const audienceMetrics = [
    { title: 'Monthly Pageviews', value: '1.2 Million+', color: 'text-red-500', icon: '📈' },
    { title: 'Subscribers', value: '85K+', color: 'text-blue-500', icon: '💌' },
    { title: 'Average Time on Site', value: '5:30 min', color: 'text-green-500', icon: '⏱️' },
    { title: 'Tech-Savvy Audience', value: '75%', color: 'text-purple-500', icon: '💻' },
];

// Mock data for ad formats
const adFormats = [
    { 
        name: 'Sponsored Article', 
        desc: 'In-depth content published on our blog, reaching our dedicated readership.', 
        color: 'bg-indigo-500/10 dark:bg-indigo-900/30' 
    },
    { 
        name: 'Display Banners', 
        desc: 'High-visibility slots across all pages (Header, Sidebar, In-Content).', 
        color: 'bg-green-500/10 dark:bg-green-900/30' 
    },
    { 
        name: 'Newsletter Promotion', 
        desc: 'Direct promotion to our engaged email subscriber base.', 
        color: 'bg-red-500/10 dark:bg-red-900/30' 
    },
    { 
        name: 'Category Sponsorship', 
        desc: 'Exclusive visibility within a specific category (e.g., Programming or Design).', 
        color: 'bg-yellow-500/10 dark:bg-yellow-900/30' 
    },
];

// Card component for metrics with Framer Motion
const MetricCard = ({ title, value, color, icon, delay }) => (
    <motion.div 
        className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border-l-4 border-indigo-400 dark:border-indigo-600"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: delay }}
    >
        <p className={`text-5xl mb-2 ${color}`}>{icon}</p>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-200 mb-1">{title}</h3>
        <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">{value}</p>
    </motion.div>
);


export default function AdvertiseWithUsPage() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-500">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.header
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl font-extrabold text-teal-600 dark:text-teal-400 sm:text-6xl">
                        Partner With Us
                    </h1>
                    <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                        Reach a highly engaged, targeted audience of developers, designers, and enthusiasts.
                    </p>
                </motion.header>

                {/* Audience Metrics Section */}
                <section className="mb-20">
                    <motion.h2 
                        className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        Our Audience at a Glance
                    </motion.h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {audienceMetrics.map((metric, index) => (
                            <MetricCard key={index} {...metric} delay={index * 0.1} />
                        ))}
                    </div>
                </section>

                {/* Ad Formats Section */}
                <section className="mb-20">
                    <motion.h2 
                        className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, amount: 0.5 }}
                    >
                        Flexible Advertising Solutions
                    </motion.h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {adFormats.map((format, index) => (
                            <motion.div 
                                key={index} 
                                className={`p-8 rounded-2xl shadow-xl ${format.color} border border-opacity-20 dark:border-opacity-10`}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{ duration: 0.6 }}
                            >
                                <h3 className="text-2xl font-bold mb-3 text-indigo-700 dark:text-indigo-300">{format.name}</h3>
                                <p className="text-gray-700 dark:text-gray-300">{format.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Contact Form Section */}
                <motion.section 
                    className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-2xl shadow-2xl border-t-8 border-teal-500 max-w-4xl mx-auto"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                >
                    <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                        Ready to Connect?
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                        Fill out the form below or email us directly at <a href="mailto:ads@yourblog.com" className="text-teal-600 hover:underline">ads@yourblog.com</a> for our full media kit and pricing.
                    </p>
                    
                    {/* Mock Contact Form */}
                    <form className="space-y-4">
                        <input 
                            type="text" 
                            placeholder="Your Company Name"
                            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white transition-colors"
                        />
                        <input 
                            type="email" 
                            placeholder="Your Email"
                            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white transition-colors"
                        />
                        <textarea
                            rows="4"
                            placeholder="Tell us about your campaign goals and budget..."
                            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white transition-colors"
                        ></textarea>
                        <motion.button
                            type="submit"
                            className="w-full py-3 px-4 bg-teal-600 text-white font-bold rounded-lg hover:bg-teal-700 transition duration-300 shadow-md"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Request Media Kit
                        </motion.button>
                    </form>
                </motion.section>
            </div>
        </div>
    );
}
