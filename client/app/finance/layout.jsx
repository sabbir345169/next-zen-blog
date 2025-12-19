"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DollarSign, FileText, Lightbulb, Menu, Moon, Sun, TrendingUp, X } from "lucide-react";

// app/finance/layout.jsx


// Finance-specific Logo Component (assuming this is part of the main app's header)
const FinanceLogo = () => (
  <Link href="/finance" className="flex items-center space-x-2 text-2xl font-extrabold text-white dark:text-yellow-300">
    <TrendingUp className="w-8 h-8 text-yellow-400" />
    <span>FinMaster</span>
  </Link>
);

// Finance-specific Navbar Component
const FinanceNavbar = () => {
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
    { name: 'Investing', href: '/finance/investing', icon: TrendingUp },
    { name: 'Budgeting', href: '/finance/budgeting', icon: DollarSign },
    { name: 'Education', href: '/finance/education', icon: Lightbulb },
    { name: 'Guides', href: '/finance/guides', icon: FileText },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      // 🟢 Fixed Navbar: fixed top-0 w-full এবং z-50 যোগ করা হলো
      // ⚠️ এখানে top-0 ব্যবহার করা হয়েছে, কারণ main web app এর header এর নিচে দেখানোর জন্য (যদি main header fixed না হয়) 
      //    যদি main web app এর header-ও fixed থাকে, তবে এখানে top-[Header Height] ক্লাসটি ব্যবহার করতে হবে।
      className="bg-indigo-800 dark:bg-gray-950 p-4 shadow-xl fixed top-40 w-full z-50 border-b border-indigo-700 dark:border-gray-800"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <FinanceLogo />

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} className="flex items-center space-x-2 text-indigo-100 hover:text-yellow-300 font-medium transition-colors duration-300 group">
              <item.icon className="w-5 h-5 group-hover:text-yellow-400 transition-colors" />
              <span>{item.name}</span>
            </Link>
          ))}
          <motion.button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-indigo-700 hover:bg-indigo-500 text-indigo-200 hover:text-white transition-all duration-300"
            whileTap={{ scale: 0.9 }}
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center space-x-4">
            <motion.button
                onClick={toggleDarkMode}
                className="p-2 rounded-full bg-indigo-700 hover:bg-indigo-500 text-indigo-200 hover:text-white transition-all duration-300"
                whileTap={{ scale: 0.9 }}
            >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-indigo-200 focus:outline-none">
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
            className="lg:hidden bg-indigo-700 dark:bg-gray-900 absolute left-0 w-full py-4 mt-2 border-t border-indigo-600 shadow-xl"
          >
            <div className="flex flex-col space-y-3 px-4">
              {navItems.map((item) => (
                <Link key={item.name} href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center space-x-3 text-indigo-100 hover:text-white font-medium transition-colors duration-300 py-2 px-3 rounded-md hover:bg-indigo-600 dark:hover:bg-gray-800">
                  <item.icon className="w-5 h-5 text-yellow-300" />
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


// Main Finance Layout
export default function FinanceLayout({ children }) {
  // যদি main web app এর header fixed থাকে এবং তার উচ্চতা 4rem (pt-16) হয়, তবে এই লেআউটে pt-16 যোগ করুন।
  // যেহেতু আপনি চান এই navbar-টি main web app এর nav-এর নিচে থাকুক, তাই এখানে pt-16 যোগ করা হলো।
  // তবে আপনার দেওয়া কোডে main app এর header Component নেই, তাই আমি ধরে নিচ্ছি এই Navbar-টিই প্রথম Fixed Navbar.
  // কিন্তু আপনার অনুরোধ অনুযায়ী, "navgula main web apper nav er neche thakbe", তাই এখানে pt-16 দিয়ে জায়গা করে দিচ্ছি।
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-500">
      <FinanceNavbar />
      {/* 🟢 pt-16 যোগ করা হয়েছে (ধরে নিচ্ছি main web app এর nav এবং এই nav এর জন্য প্রায় 16*4 = 64px জায়গা দরকার) */}
      <main className="flex-grow pt-75"> 
        {children}
      </main>
      {/* ❌ Footer Component রিমুভ করা হয়েছে */}
    </div>
  );
}