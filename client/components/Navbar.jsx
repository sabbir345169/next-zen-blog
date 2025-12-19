"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { BookOpen, ChevronDown, Loader2, Menu, Newspaper, X } from "lucide-react";

const usePathname = () =>
  typeof window !== "undefined" ? window.location.pathname : "/";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";
const API_URL = `${API_BASE_URL}/categories/with-subcategories`;

const homeNavItem = { name: "Home", path: "/", submenus: [] };

// --- Desktop Dropdown Submenu Component ---
const SubmenuDropdown = ({ submenus, categoryPath }) => {
  return (
    <div
      className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-0 w-60 z-30 
            bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 
            shadow-lg rounded-b-lg p-3 transition-opacity duration-300 opacity-0 invisible 
            group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible`}
    >
      {submenus.map((submenu, index) => {
        // ✅ FIX: Subcategory link is correctly pointing to the '/blog/[subCategorySlug]' route.
        const linkPath = `/blog/${submenu.slug}`;
        return (
          <Link
            key={index}
            href={linkPath}
            className={`block px-3 py-2 text-sm text-gray-700 dark:text-gray-200 
            hover:bg-red-50 dark:hover:bg-gray-800 rounded-md transition-colors duration-200`}
          >
            {submenu.name}
          </Link>
        );
      })}
    </div>
  );
};

const Navbar = () => {
  const activePath = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
  const [fetchedNavItems, setFetchedNavItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        // API কল করার জন্য এক্সপোনেনশিয়াল ব্যাকঅফ লজিক
        let response = null;
        let result = null;
        for (let i = 0; i < 3; i++) { // সর্বোচ্চ ৩ বার চেষ্টা করুন
            try {
                response = await fetch(API_URL);
                if (response.ok) {
                    result = await response.json();
                    break; 
                }
            } catch (e) {
                console.error(`Fetch attempt ${i + 1} failed:`, e);
                if (i < 2) await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
            }
        }
        
        if (!response || !response.ok) {
            throw new Error("Failed to fetch categories after multiple retries.");
        }

        if (!Array.isArray(result.data))
          throw new Error("Invalid API response format");

        const dynamicCategories = result.data.map((item) => ({
          name: item.name,
          // ✅ FIX: Main Category link now points to the '/article/[categorySlug]' route.
          path: `/article/${item.slug}`, 
          submenus:
            item.subcategories.map((sub) => ({
              name: sub.name,
              slug: sub.slug, 
            })) || [],
        }));

        setFetchedNavItems([homeNavItem, ...dynamicCategories]);
        setIsError(false);
      } catch (err) {
        console.error("Error fetching categories:", err);
        setIsError(true);
        setFetchedNavItems([homeNavItem]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const toggleMobileDropdown = (index) => {
    setOpenMobileDropdown(openMobileDropdown === index ? null : index);
  };

  const closeAllMenus = () => {
    setIsMenuOpen(false);
    setOpenMobileDropdown(null);
  };

  const navItemClasses = (path, isMobile = false) => {
    const isHomeActive = path === "/" && activePath === "/";
    
    // ✅ FIX: Active check updated to reflect the new dynamic routes
    // এটি সঠিক Active চেক কারণ প্রতিটি ক্যাটাগরির path এখন /article/[slug]
    const isActive = isHomeActive || (path !== "/" && activePath.startsWith(path));

    const baseStyles =
      "cursor-pointer py-2 px-3 transition-all duration-300 rounded-md relative z-10 w-full text-left text-sm font-medium whitespace-nowrap";

    let themeStyles = isActive
      ? "font-semibold bg-red-600 text-white dark:bg-green-600"
      : "text-gray-800 dark:text-gray-200 hover:bg-red-100 dark:hover:bg-gray-800";

    if (isMobile && isActive) {
      themeStyles = "font-semibold bg-red-700 text-white dark:bg-green-700";
    }

    return `${baseStyles} ${themeStyles}`;
  };

  const CategoryBar = ({ isMobile = false }) => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center py-4">
          <span className="animate-pulse text-red-600 dark:text-green-500">
            Loading Categories...
          </span>
        </div>
      );
    }

    if (isError) {
      return (
        <div className="flex justify-center items-center py-4 text-red-500">
          <span>Error loading categories.</span>
        </div>
      );
    }

    return (
      <nav
        className={`${
          isMobile
            ? "flex flex-col space-y-2"
            : "flex justify-center items-center space-x-6"
        } px-5 md:px-12 lg:px-28 py-3 w-full`}
      >
        {fetchedNavItems.map((item, index) => (
          <div
            key={item.name}
            className={`${isMobile ? "w-full" : "relative group"}`}
          >
            {isMobile ? (
              <div
                className={`${navItemClasses(
                  item.path,
                  true
                )} flex justify-between items-center w-full`}
              >
                <Link href={item.path} onClick={closeAllMenus} className="flex-grow py-1">
                  {item.name}
                </Link>

                {item.submenus && item.submenus.length > 0 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      toggleMobileDropdown(index);
                    }}
                    className="ml-2 p-1 focus:outline-none flex-shrink-0 text-inherit"
                    aria-expanded={openMobileDropdown === index}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={`h-4 w-4 transform transition-transform duration-300 ${
                        openMobileDropdown === index
                          ? "rotate-180"
                          : "rotate-0"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                )}
              </div>
            ) : (
              // Desktop Link
              <Link href={item.path} className={navItemClasses(item.path)}>
                {item.name}
              </Link>
            )}

            {!isMobile && item.submenus && item.submenus.length > 0 && (
              <SubmenuDropdown
                submenus={item.submenus}
                categoryPath={item.path} 
              />
            )}

            {isMobile && item.submenus && item.submenus.length > 0 && (
              <div
                className={`transition-max-height duration-500 ease-in-out overflow-hidden ${
                  openMobileDropdown === index
                    ? "max-h-96 opacity-100 pt-1 pb-2"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div
                  className={`pl-6 flex flex-col space-y-1 ml-3 border-l border-red-300 dark:border-gray-700`}
                >
                  {item.submenus.map((submenu, subIndex) => {
                    // ✅ FIX: Subcategory link updated to '/blog/[subCategorySlug]'
                    const linkPath = `/blog/${submenu.slug}`;
                    const isSubActive = activePath.startsWith(linkPath);
                    const subActive =
                      isSubActive
                        ? "bg-red-200 text-red-900 dark:bg-green-800 dark:text-white"
                        : "";
                    return (
                      <Link
                        key={subIndex}
                        href={linkPath} // Updated Link Path
                        onClick={closeAllMenus}
                        className={`text-sm py-1 px-2 rounded-md transition-colors duration-200 text-gray-600 dark:text-gray-400 hover:bg-red-100 dark:hover:bg-gray-800 ${subActive}`}
                      >
                        {submenu.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ))}
      </nav>
    );
  };

  return (
    <div className="bg-white dark:bg-[#0a0a0a] border-b border-red-600 dark:border-green-600 sticky top-0 lg:top-[68px] z-40 transition-colors duration-500">
      {/* --- Mobile Header --- */}
      {/* ✅ পরিবর্তন: 'Categories' টেক্সটটি সরিয়ে দেওয়া হলো। 
      এখন শুধু মেনু আইকনটি থাকবে এবং এটি থিম সুইচ আইকনের (যদি থাকে)
      পাশাপাশি থাকবে, কারণ এটি এখন শুধুমাত্র মেনু বাটন হিসেবে কাজ করছে। */}
      <div className="flex justify-end items-center px-5 py-3 lg:hidden">
        {/*
        <h2 className="text-lg font-bold text-red-800 dark:text-gray-200">
          Categories
        </h2> 
        */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 border rounded-md border-red-400 dark:border-gray-600 text-red-700 dark:text-gray-300"
          aria-label="Toggle Categories"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-6 w-6 transform transition-transform duration-300 ${
              isMenuOpen ? "rotate-180" : "rotate-0"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16m-7 6h7"
            />
          </svg>
        </button>
      </div>

      {/* --- Desktop Navbar --- */}
      <div className="hidden lg:flex justify-center items-center relative">
        <CategoryBar />
      </div>

      {/* --- Mobile Side Menu --- */}
      <div
        onClick={closeAllMenus}
        className={`fixed inset-0 z-50 transform lg:hidden
          transition-opacity duration-500 ease-in-out ${
            isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }
          ${isMenuOpen ? "bg-black bg-opacity-50" : "bg-transparent"}
        `}
        aria-hidden={!isMenuOpen}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`bg-gray-50 dark:bg-gray-900 w-64 h-full shadow-2xl overflow-y-auto absolute top-0 left-0 
          transition-transform duration-500 ease-in-out ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="p-5 pt-[68px]">
            <CategoryBar isMobile={true} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;