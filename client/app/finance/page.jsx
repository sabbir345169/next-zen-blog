"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { BarChart, Calculator, DollarSign, Lightbulb, PiggyBank, ShieldCheck, TrendingUp, Users } from "lucide-react";

// app/finance/page.jsx
// 🟢 ShieldCheck এবং অন্যান্য আইকন এখানে যোগ করা হলো

const FinanceLandingPage = () => {
  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };
  
  const toolCards = [
    { title: "Loan Calculator", icon: Calculator, description: "Calculate monthly payments and total interest easily." },
    { title: "Net Worth Tracker", icon: BarChart, description: "Track your assets and liabilities to monitor growth." },
    { title: "Budget Planner", icon: PiggyBank, description: "Create and manage your monthly budget goals." },
  ];
  
  const features = [
    { title: "Personalized Roadmaps", description: "Get a custom plan based on your current financial situation and goals.", icon: Lightbulb },
    { title: "Expert Consultations", description: "One-on-one sessions with certified financial advisors.", icon: Users },
    { title: "Secure Data Handling", description: "Your financial data is protected with bank-level encryption.", icon: ShieldCheck },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen"
    >
      {/* Hero Section - BOLD, COLORFUL, and UNIQUE */}
      <div className="relative bg-gradient-to-r from-blue-700 to-indigo-800 dark:from-gray-900 dark:to-gray-800 text-white py-20 md:py-32 overflow-hidden shadow-xl">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image src="https://images.unsplash.com/photo-1590283151811-db6d3f23a5f1?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Finance Background"
                fill
                objectFit="cover"
                priority
                className="grayscale"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-yellow-300 drop-shadow-lg"
          >
            Master Your Money Matters
          </motion.h1>
          <motion.p
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 text-blue-100"
          >
            Your ultimate guide to smart investing, effective budgeting, and securing your financial future.
          </motion.p>
          <motion.a
            href="/finance/articles"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
            className="inline-block bg-yellow-400 text-gray-900 font-bold px-8 py-4 rounded-full text-lg shadow-2xl hover:bg-yellow-300 transition-transform transform hover:scale-105"
          >
            Explore All Finance Resources
          </motion.a>
        </div>
      </div>

      {/* Featured Sections / Value Propositions (4 Cards) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-900 dark:text-white">
          What We Offer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div variants={cardVariants} initial="hidden" animate="visible" className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border-t-4 border-yellow-400 hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
            <TrendingUp className="w-12 h-12 text-yellow-500 mb-4" />
            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Smart Investing</h3>
            <p className="text-gray-600 dark:text-gray-400">Deep dives into stocks, crypto, real estate, and more. Grow your wealth wisely.</p>
          </motion.div>
          <motion.div variants={cardVariants} initial="hidden" animate="visible" className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border-t-4 border-red-500 hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
            <PiggyBank className="w-12 h-12 text-red-500 mb-4" />
            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Personal Budgeting</h3>
            <p className="text-gray-600 dark:text-gray-400">Tools and tips to manage your money, save effectively, and achieve financial freedom.</p>
          </motion.div>
          <motion.div variants={cardVariants} initial="hidden" animate="visible" className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border-t-4 border-green-500 hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
            <ShieldCheck className="w-12 h-12 text-green-500 mb-4" />
            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Debt & Credit</h3>
            <p className="text-gray-600 dark:text-gray-400">Strategies to clear debt, build credit, and improve your financial health.</p>
          </motion.div>
          <motion.div variants={cardVariants} initial="hidden" animate="visible" className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border-t-4 border-blue-500 hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
            <Lightbulb className="w-12 h-12 text-blue-500 mb-4" />
            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Financial Education</h3>
            <p className="text-gray-600 dark:text-gray-400">Demystifying complex financial topics into easy-to-understand articles.</p>
          </motion.div>
        </div>
      </div>
      
      {/* New Section: Why Choose Us (3 Feature Cards) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <h2 className="text-4xl font-extrabold text-center mb-6 text-gray-900 dark:text-white">
          Why Trust Our Platform?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
                <motion.div 
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.15, duration: 0.5 }}
                    className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border-l-4 border-green-500 flex items-start space-x-4"
                >
                    <feature.icon className="w-8 h-8 text-green-500 mt-1 flex-shrink-0" />
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{feature.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
      
      {/* Financial Tools Section (3 Cards) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <h2 className="text-4xl font-extrabold text-center mb-6 text-gray-900 dark:text-white">
          Tools for Your Success
        </h2>
        <p className="text-center text-xl text-gray-600 dark:text-gray-400 mb-12">
            Use our free, simple tools to manage your finances instantly.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {toolCards.map((tool, index) => (
                <motion.div 
                    key={index}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.15, duration: 0.5 }}
                    className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-indigo-200 dark:border-indigo-900 text-center"
                >
                    <tool.icon className="w-10 h-10 text-indigo-500 mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{tool.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{tool.description}</p>
                    <Link href="#" className="mt-4 inline-block text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 font-semibold text-sm">
                        Use Tool &rarr;
                    </Link>
                </motion.div>
            ))}
        </div>
      </div>
      
      {/* Latest Finance Articles - (Blog Section) - 3 Articles */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-900 dark:text-white">
          Latest Insights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Blog Article 1 */}
          <motion.div variants={cardVariants} initial="hidden" animate="visible" transition={{ delay: 0.6 }} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">
            <Image src="https://images.unsplash.com/photo-1579621970563-fa0205fdb55e?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Blog Post" width={400} height={200} className="rounded-lg mb-4 object-cover w-full h-48" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">How to Start Investing with $100</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">A beginner's guide to building your first investment portfolio...</p>
            <Link href="#" className="mt-4 inline-block text-yellow-500 hover:text-yellow-600 font-semibold transition-colors">Read More &rarr;</Link>
          </motion.div>
          {/* Blog Article 2 */}
          <motion.div variants={cardVariants} initial="hidden" animate="visible" transition={{ delay: 0.7 }} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">
            <Image src="https://images.unsplash.com/photo-1543286386-2e659306ebc5?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Blog Post" width={400} height={200} className="rounded-lg mb-4 object-cover w-full h-48" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Understanding Compound Interest</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">The secret to long-term wealth accumulation...</p>
            <Link href="#" className="mt-4 inline-block text-yellow-500 hover:text-yellow-600 font-semibold transition-colors">Read More &rarr;</Link>
          </motion.div>
          {/* Blog Article 3 */}
          <motion.div variants={cardVariants} initial="hidden" animate="visible" transition={{ delay: 0.8 }} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">
            <Image src="https://images.unsplash.com/photo-1563986768605-da4d148e7166?q=80&w=2942&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Blog Post" width={400} height={200} className="rounded-lg mb-4 object-cover w-full h-48" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">The Dangers of High-Interest Debt</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">How to identify and tackle credit card debt...</p>
            <Link href="#" className="mt-4 inline-block text-yellow-500 hover:text-yellow-600 font-semibold transition-colors">Read More &rarr;</Link>
          </motion.div>
        </div>
      </div>
      
      {/* Final Call to Action (CTA) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 mb-16">
        <div className="bg-indigo-600 dark:bg-indigo-900 text-white p-12 rounded-xl shadow-2xl text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Ready to Achieve Financial Freedom?</h2>
            <p className="text-lg mb-8 opacity-90">Join thousands of smart individuals taking control of their money today.</p>
            <Link 
                href="/finance/join" 
                className="inline-block bg-yellow-400 text-gray-900 font-bold px-10 py-4 rounded-full text-lg shadow-xl hover:bg-yellow-300 transition-transform transform hover:scale-105"
            >
                Start Your Journey Now
            </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default FinanceLandingPage;