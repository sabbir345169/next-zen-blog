"use client";
import { motion } from "framer-motion";

// আপনার দেওয়া সমস্ত ব্লগ ক্যাটাগরি
const blogCategories = [
    'Design', 'Programming', 'JavaScript Frameworks', 'Python Tutorials', 
    'Backend Development', 'Data Structures & Algo', 'DevOps & Git', 
    'Mobile App Dev', 'Career & Interview Tips', 'Low Code/No Code', 
    'Marketing', 'Food & Kitchen', 'Fashion', 'Trending', 'Travels'
];

// সাইটের অন্যান্য প্রধান লিংক
const mainLinks = [
    { title: 'Home', href: '/' },
    { title: 'About Us', href: '/about' },
    { title: 'Contact', href: '/contact' },
    { title: 'Privacy Policy', href: '/privacy' },
    { title: 'Terms of Service', href: '/terms' },
];

// ফুটার লিংক যা এই পেজগুলোর সাথে সম্পর্কিত
const utilityLinks = [
    { title: 'Advertise with Us', href: '/advertise-with-us' },
    { title: 'Write for Us', href: '/write-for-us' },
];

// Framer Motion variant for container staggering
const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

// Framer Motion variant for list items
const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
};

// Link Component with hover animation
const AnimatedLink = ({ title, href }) => (
    <motion.a 
        href={href} 
        className="block p-3 transition-colors duration-300 rounded-lg hover:bg-indigo-100 dark:hover:bg-gray-700 dark:text-gray-200 text-gray-800 font-medium"
        variants={item}
        whileHover={{ scale: 1.02, x: 5, color: '#4F46E5' }} // Hover effect
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
        {title}
    </motion.a>
);

export default function SitemapPage() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-500">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <motion.header
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl font-extrabold text-indigo-700 dark:text-indigo-400 sm:text-6xl">
                        Complete Site Map
                    </h1>
                    <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
                        Easily find every section and resource of our comprehensive blog.
                    </p>
                </motion.header>

                {/* Content Sections - Grid Layout */}
                <motion.div 
                    className="grid grid-cols-1 gap-12 lg:grid-cols-3"
                    variants={container}
                    initial="hidden"
                    animate="show"
                >
                    {/* Column 1: Main Pages */}
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-indigo-500">
                        <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">
                            Core Pages
                        </h2>
                        <motion.div className="space-y-2">
                            {mainLinks.map((link, index) => (
                                <AnimatedLink key={index} {...link} />
                            ))}
                        </motion.div>
                    </div>

                    {/* Column 2: Blog Categories */}
                    <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-teal-500">
                        <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">
                            All Blog Categories
                        </h2>
                        {/* Dynamic Grid for Categories */}
                        <motion.div className="grid grid-cols-2 md:grid-cols-3 gap-4" variants={container} initial="hidden" animate="show">
                            {blogCategories.map((category, index) => (
                                <motion.a 
                                    key={index}
                                    href={`/category/${category.toLowerCase().replace(/\s/g, '-')}`}
                                    className="text-center p-4 bg-teal-50 hover:bg-teal-100 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-xl shadow transition duration-300"
                                    variants={item}
                                    whileHover={{ y: -3, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
                                >
                                    <span className="font-semibold text-teal-700 dark:text-teal-300">{category}</span>
                                </motion.a>
                            ))}
                        </motion.div>
                    </div>

                    {/* Column 3: Utility & Legal Links (Moved to bottom on mobile) */}
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 lg:col-span-3 lg:w-1/3 lg:mx-auto">
                        <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">
                            Collaborate
                        </h2>
                        <motion.div className="space-y-2">
                            {utilityLinks.map((link, index) => (
                                <AnimatedLink key={index} {...link} />
                            ))}
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
