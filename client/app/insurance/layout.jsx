"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Car, FileText, Heart, Home, Menu, Moon, Shield, Sun, X } from "lucide-react";

// app/insurance/layout.jsx


// Insurance-specific Logo Component
const InsuranceLogo = () => (
  <Link href="/insurance" className="flex items-center space-x-2 text-2xl font-extrabold text-white dark:text-blue-300">
    <Shield className="w-8 h-8 text-blue-400" />
    <span>InsuranceSecure</span>
  </Link>
);

// Insurance-specific Navbar Component
const InsuranceNavbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
        setIsDarkMode(true);
      }
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => {
      const newMode = !prev;
      if (newMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      return newMode;
    });
  };

  const navItems = [
    { name: 'Health', href: '/insurance/health', icon: Heart },
    { name: 'Life', href: '/insurance/life', icon: Shield },
    { name: 'Auto', href: '/insurance/auto', icon: Car },
    { name: 'Business', href: '/insurance/business', icon: Briefcase },
    { name: 'All Guides', href: '/insurance/guides', icon: FileText }
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      // 🟢 Fixed Navbar: fixed top-0 w-full এবং z-50 যোগ করা হলো
      className="bg-blue-900 dark:bg-gray-950 p-4 shadow-xl fixed top-40 w-full z-50 border-b border-blue-800 dark:border-gray-800"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <InsuranceLogo />

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} className="flex items-center space-x-2 text-blue-100 hover:text-blue-300 font-medium transition-colors duration-300 group">
              <item.icon className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
              <span>{item.name}</span>
            </Link>
          ))}
          <motion.button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-blue-700 hover:bg-blue-500 text-blue-200 hover:text-white transition-all duration-300"
            whileTap={{ scale: 0.9 }}
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center space-x-4">
            <motion.button
                onClick={toggleDarkMode}
                className="p-2 rounded-full bg-blue-700 hover:bg-blue-500 text-blue-200 hover:text-white transition-all duration-300"
                whileTap={{ scale: 0.9 }}
            >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-blue-200 focus:outline-none">
                {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-blue-800 dark:bg-gray-900 absolute left-0 w-full py-4 mt-2 border-t border-blue-700 shadow-xl"
          >
            <div className="flex flex-col space-y-3 px-4">
              {navItems.map((item) => (
                <Link key={item.name} href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center space-x-3 text-blue-100 hover:text-white font-medium transition-colors duration-300 py-2 px-3 rounded-md hover:bg-blue-700 dark:hover:bg-gray-800">
                  <item.icon className="w-5 h-5 text-blue-400" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};


// Main Insurance Layout
export default function InsuranceLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-500">
      <InsuranceNavbar />
      {/* 🟢 pt-16 যোগ করা হয়েছে (Finance Layout-এর সাথে সামঞ্জস্য রেখে) */}
      <main className="flex-grow pt-75">
        {children}
      </main>
      {/* ❌ Footer Component রিমুভ করা হয়েছে */}
    </div>
  );
}