"use client";
import React from "react";
import { motion } from "framer-motion";
import { Download, FileText, Globe } from "lucide-react";

// app/press-media/page.jsx



const PressMediaPage = () => {
  // Framer Motion Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
  };

  const Card = ({ title, description, icon: Icon, href }) => (
    <motion.a 
      href={href} 
      target="_blank"
      variants={itemVariants}
      className="flex flex-col items-start p-6 rounded-xl shadow-xl bg-white dark:bg-gray-800 border-t-4 border-red-500 hover:shadow-2xl transition duration-300 ease-in-out transform hover:-translate-y-1 group"
      whileHover={{ scale: 1.02 }}
    >
      <Icon className="w-10 h-10 mb-4 text-red-500 group-hover:text-red-600 transition-colors" />
      <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-gray-100">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{description}</p>
      <span className="mt-4 text-red-500 font-semibold group-hover:text-red-600 transition-colors">Download / View →</span>
    </motion.a>
  );

  return (
    <motion.div
      className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-8 lg:p-12 transition-colors duration-500"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Page Header */}
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
          Press & Media Kit
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          All the essential resources, brand assets, and recent press releases for journalists and partners.
        </p>
      </motion.header>

      {/* Main Content Sections */}
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* 1. Brand Assets */}
        <section>
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-6 border-b pb-2 text-red-600 dark:text-red-400">
            Brand Assets
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card
              title="Official Logo Kit (PNG/SVG)"
              description="High-resolution logo files for all uses, including dark and light backgrounds."
              icon={Download}
              href="/assets/logo-kit.zip"
            />
            <Card
              title="Brand Guidelines PDF"
              description="Our comprehensive guide on color palettes, typography, and correct usage."
              icon={FileText}
              href="/assets/brand-guidelines.pdf"
            />
            <Card
              title="Boilerplate & Company Bio"
              description="Quick, approved text snippets for short and long-form introductions."
              icon={Globe}
              href="/about-us"
            />
          </div>
        </section>

        {/* 2. Recent Press Releases */}
        <section>
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-6 border-b pb-2 text-red-600 dark:text-red-400">
            Recent Press Releases
          </motion.h2>
          <motion.div variants={containerVariants} className="space-y-4">
            {/* Example Press Release Items */}
            {[
              { id: 1, date: "Oct 1, 2025", title: "Blogger Launches New AI-Powered Content Engine", link: "#" },
              { id: 2, date: "Sep 15, 2025", title: "Announcing $5M Seed Funding Round for Global Expansion", link: "#" },
              { id: 3, date: "Aug 22, 2025", title: "50 Million Monthly Readers Milestone Reached", link: "#" },
            ].map((release, index) => (
              <motion.div
                key={release.id}
                variants={itemVariants}
                custom={index}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition duration-300"
              >
                <div className="mb-2 sm:mb-0">
                  <p className="text-sm font-medium text-red-500">{release.date}</p>
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100 hover:text-red-600 transition-colors">
                    <a href={release.link}>{release.title}</a>
                  </h4>
                </div>
                <a href={release.link} className="flex items-center text-red-500 font-medium hover:text-red-600 transition-colors">
                  Read Full Release <Globe className="w-4 h-4 ml-2" />
                </a>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* 3. Media Contact */}
        <section>
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-6 border-b pb-2 text-red-600 dark:text-red-400">
            Media Contact
          </motion.h2>
          <motion.div variants={itemVariants} className="p-8 bg-red-50 dark:bg-red-900/20 rounded-xl shadow-lg border border-red-200 dark:border-red-800">
            <p className="text-lg font-medium mb-4 text-gray-800 dark:text-gray-100">
              For immediate media inquiries, interviews, or exclusive content requests, please contact our dedicated team:
            </p>
            <p className="text-2xl font-extrabold text-red-600 dark:text-red-400">
              media@yourblogdomain.com
            </p>
          </motion.div>
        </section>

      </div>
    </motion.div>
  );
};

export default PressMediaPage;