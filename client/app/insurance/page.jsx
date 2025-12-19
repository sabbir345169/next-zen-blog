"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Car, CheckCircle, Heart, Home, Phone, Plane, Quote, ShieldAlert, UserCheck } from "lucide-react";

// app/insurance/page.jsx

const InsuranceLandingPage = () => {
  const cardVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 0.5 } },
  };

  const services = [
    { title: 'Health Plans', icon: Heart, description: 'Find the best medical coverage for you and your family.', href: '/insurance/health' },
    { title: 'Auto Coverage', icon: Car, description: 'Compare quotes and get protected on the road.', href: '/insurance/auto' },
    { title: 'Life Policies', icon: UserCheck, description: 'Secure your family’s future with top-rated life insurance.', href: '/insurance/life' },
    { title: 'Home & Property', icon: Home, description: 'Protect your biggest asset from damage and disasters.', href: '/insurance/home' },
    { title: 'Business Protection', icon: Briefcase, description: 'Commercial coverage for liability, property, and more.', href: '/insurance/business' },
    { title: 'Travel Safety', icon: Plane, description: 'Comprehensive insurance for your trips abroad.', href: '/insurance/travel' },
  ];
  
  const testimonials = [
    { quote: "The comparison tool saved me hours and found a policy 30% cheaper!", name: "Sarah K.", role: "Auto Insurance Client" },
    { quote: "Clear, unbiased guides made choosing my family's health plan simple.", name: "James L.", role: "New Health Plan Holder" },
    { quote: "Excellent service and a smooth claim process when I needed it most.", name: "Priya M.", role: "Home Insurance User" },
  ];

  const faqs = [
    { question: "How often should I review my insurance policy?", answer: "It's best to review your policy annually or whenever you have a major life change (e.g., new house, marriage, new business)." },
    { question: "What is a deductible?", answer: "A deductible is the amount you pay out-of-pocket before your insurance coverage begins to pay." },
    { question: "Do I need insurance if I rent?", answer: "Yes, Renter's insurance is crucial to cover your personal belongings and protect against liability." },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen"
    >
      {/* Hero Section - Security, Trust, Blue Theme */}
      <div className="relative bg-gradient-to-r from-blue-700 to-teal-600 dark:from-gray-800 dark:to-gray-900 text-white py-20 md:py-32 overflow-hidden shadow-2xl">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Insurance Background"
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
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-blue-200 drop-shadow-lg"
          >
            Protect What Matters Most
          </motion.h1>
          <motion.p
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 text-blue-100"
          >
            Find the clarity you need to choose the right insurance plan with confidence.
          </motion.p>
          <motion.a
            href="/insurance/quotes"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
            className="inline-block bg-white text-blue-700 font-bold px-8 py-4 rounded-full text-lg shadow-2xl hover:bg-gray-200 transition-transform transform hover:scale-105"
          >
            Get A Free Quote Now
          </motion.a>
        </div>
      </div>

      {/* Service Grid - Core Insurance Types (6 Cards) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-900 dark:text-white">
          Our Main Coverage Types
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={service.title} 
              variants={cardVariants} 
              initial="hidden" 
              animate="visible" 
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border-b-4 border-blue-500 hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 cursor-pointer"
            >
              <service.icon className="w-12 h-12 text-blue-500 mb-4" />
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{service.description}</p>
              <Link href={service.href} className="mt-4 inline-block text-blue-600 dark:text-blue-400 hover:text-blue-700 font-semibold transition-colors">
                Learn More &rarr;
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* New Section: Contact CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-teal-600 dark:bg-teal-800 text-white p-10 rounded-xl shadow-2xl flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
                <Phone className="w-10 h-10 text-white" />
                <div>
                    <h3 className="text-2xl font-bold">Need Personal Advice?</h3>
                    <p className="text-teal-100">Talk to a licensed agent today—it's free.</p>
                </div>
            </div>
            <a 
                href="tel:+18005551234" 
                className="bg-white text-teal-700 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-gray-200 transition-colors transform hover:scale-105"
            >
                Call (800) 555-1234
            </a>
        </div>
      </div>
      
      {/* Testimonials (3 Cards) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-900 dark:text-white">
          Trusted by Our Users
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, index) => (
                <motion.div 
                    key={index}
                    initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.15, duration: 0.5 }}
                    className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg border-t-4 border-teal-400"
                >
                    <Quote className="w-8 h-8 text-teal-500 mb-4 opacity-70" />
                    <p className="text-lg italic text-gray-700 dark:text-gray-300 mb-4">"{test.quote}"</p>
                    <p className="font-semibold text-blue-600 dark:text-blue-400">{test.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-500">{test.role}</p>
                </motion.div>
            ))}
        </div>
      </div>

      {/* Latest Insurance Articles - (Blog Section) - 3 Articles */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-900 dark:text-white">
          Latest Insurance News & Analysis
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Example placeholder 1 */}
          <motion.div variants={cardVariants} initial="hidden" animate="visible" transition={{ delay: 0.6 }} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">
            <Image src="https://images.unsplash.com/photo-1579621970563-fa0205fdb55e?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Blog Post" width={400} height={200} className="rounded-lg mb-4 object-cover w-full h-48" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">The Ultimate Guide to Term Life Insurance</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Understanding the pros and cons of term vs. whole life policies.</p>
            <Link href="#" className="mt-4 inline-block text-blue-600 dark:text-blue-400 hover:text-blue-700 font-semibold transition-colors">Read Full Guide &rarr;</Link>
          </motion.div>
          {/* Example placeholder 2 */}
          <motion.div variants={cardVariants} initial="hidden" animate="visible" transition={{ delay: 0.7 }} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">
            <Image src="https://images.unsplash.com/photo-1543286386-2e659306ebc5?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Blog Post" width={400} height={200} className="rounded-lg mb-4 object-cover w-full h-48" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Saving on Auto Insurance: 5 Key Tips</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Strategies to lower your premium without compromising coverage.</p>
            <Link href="#" className="mt-4 inline-block text-blue-600 dark:text-blue-400 hover:text-blue-700 font-semibold transition-colors">Read Full Guide &rarr;</Link>
          </motion.div>
          {/* Example placeholder 3 */}
          <motion.div variants={cardVariants} initial="hidden" animate="visible" transition={{ delay: 0.8 }} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">
            <Image src="https://images.unsplash.com/photo-1563986768605-da4d148e7166?q=80&w=2942&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Blog Post" width={400} height={200} className="rounded-lg mb-4 object-cover w-full h-48" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Business Insurance: What Every Startup Needs</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Essential liability and property coverage for new ventures.</p>
            <Link href="#" className="mt-4 inline-block text-blue-600 dark:text-blue-400 hover:text-blue-700 font-semibold transition-colors">Read Full Guide &rarr;</Link>
          </motion.div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 mb-16">
        <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-900 dark:text-white">
          Quick Answers (FAQ)
        </h2>
        <div className="space-y-4">
            {faqs.map((faq, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border border-blue-100 dark:border-blue-900"
                >
                    <h3 className="flex items-center text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        <CheckCircle className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                        {faq.question}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 ml-8">{faq.answer}</p>
                </motion.div>
            ))}
        </div>
      </div>
    </motion.div>
  );
};

export default InsuranceLandingPage;