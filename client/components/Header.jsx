"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { assets } from "@/Assets/assets";
import { useTheme } from "@/components/ThemeContext";

/**
 * ✅ পরিবর্তন: মেনু ফেচ করার সমস্ত ফাংশন এবং লজিক সরানো হলো।
 * ✅ পরিবর্তন: TranslateDropdown কম্পোনেন্ট এবং এর ডেটা সরানো হলো।
 * ✅ পরিবর্তন: SIGN_IN_PATH ডেটা সরানো হলো।
 * ✅ পরিবর্তন: MOBILE_FALLBACK_MENUS ডেটা সরানো হলো।
 */

// --- অতিরিক্ত ডেটা: Mobile Menu Links ---
// আপনার অনুরোধ অনুযায়ী এখন অব্যবহৃত এবং সরিয়ে দেওয়া হলো।

const Header = () => {
    // ✅ পরিবর্তন: activePath এখন আর MobileMenuContent এ ব্যবহৃত হচ্ছে না, কিন্তু রাখা হলো
    const activePath = usePathname(); 
    
    // ✅ পরিবর্তন: isMenuOpen State সরানো হলো
    // const [isMenuOpen, setIsMenuOpen] = useState(false); 

    // ✅ Theme context থেকে theme state এবং toggle function নিন
    const { theme, toggleTheme } = useTheme(); 
    const isDark = theme === 'dark';

    // ✅ পরিবর্তন: closeMenu ফাংশন সরানো হলো
    // const closeMenu = () => { /* ... */ }; 

    // 💡 Header Color Classes (Main)
    const headerBg = isDark 
        ? 'bg-gray-900 border-b border-gray-700' 
        : 'bg-white border-b border-gray-200 shadow-md';
    
    // 💡 Logo Class (Invert only in Dark Mode)
    const logoClass = isDark 
        ? "w-[130px] sm:w-auto invert brightness-200 saturate-150" 
        : "w-[130px] sm:w-auto"; 

    // 💡 Theme Switch Button Class
    const themeButtonClass = isDark
        ? 'text-red-400 border-red-600 hover:bg-gray-800' 
        : 'text-gray-700 border-gray-300 hover:bg-gray-100';

    // ✅ পরিবর্তন: Mobile Menu Button Class সরানো হলো।

    // ✅ পরিবর্তন: MobileMenuContent ফাংশন সরানো হলো।

    return (
        <header className={`${headerBg} transition-colors duration-500 sticky top-0 z-50`}>
            {/* Desktop and Tablet Bar */}
            {/* এখানে flex justify-between রাখা হয়েছে যাতে লোগো একপাশে এবং আইকন আরেক পাশে থাকে */}
            <div className="flex justify-between items-center py-4 px-5 md:px-12 lg:px-28">
                
                {/* 🏠 Logo (Home Link) */}
                <Link href="/">
                    <Image 
                        src={assets.logo} 
                        width={180} 
                        height={30} 
                        alt="Blogger Logo" 
                        // 💡 Dynamic Logo Class
                        className={logoClass} 
                    />
                </Link>

                {/* ✅ পরিবর্তন: Top Nav Menu (About, Contact etc) সরানো হলো */}
                <div className="flex-1 hidden lg:flex justify-center items-center h-10 px-4"> 
                    {/* এখানে কোনো নেভিগেশন মেনু নেই */}
                </div>
                {/* End of Top Nav Menu */}

                <div className="flex items-center gap-4">
                    {/* ✅ পরিবর্তন: Translate Feature for Desktop সরানো হলো */}
                    
                    {/* 💡 থিম সুইচ বাটন - শুধুমাত্র এটিই থাকবে */}
                    <button 
                        onClick={toggleTheme} 
                        className={`p-2 cursor-pointer transition-colors duration-300 border rounded-full ${themeButtonClass}`}
                        aria-label="Toggle Dark/Light Mode"
                    >
                        {isDark 
                            ? <Sun className="w-6 h-6"/> 
                            : <Moon className="w-6 h-6"/> 
                        }
                    </button>
                    
                    {/* ✅ পরিবর্তন: Sign In Button সরানো হলো */}
                    
                    {/* ✅ পরিবর্তন: Mobile Menu Button (Hamburger) সরানো হলো */}
                </div>
            </div>

            {/* ✅ পরিবর্তন: Mobile Sidebar/Menu এবং Overlay লজিক সরানো হলো */}
            
        </header>
    );
};

export default Header;