"use client";
import { motion } from "framer-motion";

// আপনার দেওয়া সমস্ত ব্লগ ক্যাটাগরি
const writingTopics = [
    'Programming', 'Design', 'JavaScript Frameworks', 'Python Tutorials', 
    'Backend Development', 'Data Structures & Algo', 'DevOps & Git', 
    'Mobile App Dev', 'Career & Interview Tips', 'Low Code/No Code', 
    'Marketing', 'Food & Kitchen', 'Fashion', 'Trending', 'Travels'
];

// Benefits of writing for the blog
const benefits = [
    { title: 'Global Exposure', desc: 'Reach millions of monthly readers and grow your personal brand.', icon: '🌍' },
    { title: 'Author Bio & Link', desc: 'Promote your social media and portfolio with a dedicated author profile.', icon: '🔗' },
    { title: 'Payment', desc: 'Competitive payment for high-quality, original, and well-researched content.', icon: '💰' },
    { title: 'Expert Recognition', desc: 'Be recognized as an expert in your field by a professional editorial team.', icon: '⭐' },
];

// Framer Motion variant for sequential steps
const stepVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
};

export default function WriteForUsPage() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-500">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.header
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 p-6 bg-yellow-50 dark:bg-gray-800 rounded-3xl shadow-xl border-b-4 border-yellow-500"
                >
                    <h1 className="text-5xl font-extrabold text-red-600 dark:text-red-400 sm:text-6xl">
                        Write for Us: Become a Contributor
                    </h1>
                    <p className="mt-4 text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto">
                        Share your passion and expertise with our global community. We are looking for unique voices!
                    </p>
                </motion.header>

                {/* Benefits Section */}
                <section className="mb-20">
                    <motion.h2 
                        className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        Why Write for Our Blog?
                    </motion.h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit, index) => (
                            <motion.div 
                                key={index} 
                                className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border-t-4 border-purple-400 dark:border-purple-600"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                <p className="text-5xl mb-3">{benefit.icon}</p>
                                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-200">{benefit.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400">{benefit.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Submission Guidelines Section */}
                <section className="mb-20 bg-indigo-50 dark:bg-gray-800 p-8 rounded-2xl shadow-inner">
                    <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
                        Submission Guidelines
                    </h2>
                    <ol className="space-y-6 max-w-4xl mx-auto">
                        {['1. Originality: Content must be 100% unique and not published elsewhere.', '2. Length: Articles should be between 1000 and 2500 words.', '3. Tone: Maintain an informative, professional, and friendly tone.', '4. Formatting: Use clear headings, bullet points, and high-quality images (with source).', '5. Revisions: Be open to working with our editorial team for final edits.'].map((step, index) => (
                            <motion.li 
                                key={index} 
                                className="flex items-start bg-white dark:bg-gray-700 p-4 rounded-lg shadow-md border-l-4 border-indigo-500"
                                variants={stepVariants}
                                initial="initial"
                                whileInView="animate"
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                viewport={{ once: true, amount: 0.5 }}
                            >
                                <span className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 mr-4">{index + 1}.</span>
                                <p className="text-lg text-gray-800 dark:text-gray-200">{step.substring(3)}</p>
                            </motion.li>
                        ))}
                    </ol>
                </section>

                {/* Topics We Cover Section */}
                <section className="mb-20">
                    <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
                        Topics We Love
                    </h2>
                    <motion.div 
                        className="flex flex-wrap justify-center gap-3"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.5, staggerChildren: 0.05 }}
                        viewport={{ once: true, amount: 0.5 }}
                    >
                        {writingTopics.map((topic, index) => (
                            <motion.span 
                                key={index} 
                                className="px-4 py-2 text-sm font-semibold rounded-full bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300 shadow-sm cursor-pointer"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                whileHover={{ scale: 1.1, rotate: 2 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                {topic}
                            </motion.span>
                        ))}
                    </motion.div>
                </section>

                {/* Pitch Submission Section */}
                <motion.section 
                    className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-2xl shadow-2xl border-t-8 border-red-500 max-w-4xl mx-auto"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                >
                    <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                        Submit Your Article Pitch
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                        Send us a brief outline of your idea and why you are the best person to write it.
                    </p>
                    
                    {/* Mock Pitch Form */}
                    <form className="space-y-4">
                        <input 
                            type="text" 
                            placeholder="Your Name"
                            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 dark:bg-gray-700 dark:text-white transition-colors"
                        />
                        <input 
                            type="email" 
                            placeholder="Your Email"
                            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 dark:bg-gray-700 dark:text-white transition-colors"
                        />
                        <input 
                            type="text" 
                            placeholder="Article Title (Draft)"
                            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 dark:bg-gray-700 dark:text-white transition-colors"
                        />
                        <textarea
                            rows="6"
                            placeholder="Pitch Summary (Max 200 words): What will the article cover? Why is it relevant now?"
                            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 dark:bg-gray-700 dark:text-white transition-colors"
                        ></textarea>
                        <motion.button
                            type="submit"
                            className="w-full py-3 px-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition duration-300 shadow-md"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Send Pitch
                        </motion.button>
                    </form>
                </motion.section>
            </div>
        </div>
    );
}
