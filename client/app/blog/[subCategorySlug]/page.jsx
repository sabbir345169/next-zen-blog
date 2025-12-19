// app/[categorySlug]/[subCategorySlug]/page.jsx (Updated)

import BlogGridSection from "../../../components/BlogGridSection";
import BlogListSlider from "../../../components/BlogListSlider";
// import BlogSidebarSection from "../../../components/BlogSidebarSection"; // ❌ রিমুভ করা হলো
import SidebarFollowUs from "../../../components/SidebarFollowUs"; // ✅ নতুন ইম্পোর্ট
import SidebarPopularPosts from "../../../components/SidebarPopularPosts"; // ✅ নতুন ইম্পোর্ট
import BlogListNewsletter from "../../../components/BlogListNewsletter"; // ✅ এখন সরাসরি ইম্পোর্ট করা হলো
import React from "react";

// ✅ capitalizeSlug function added (required for this Server Component)
const capitalizeSlug = (slug) => {
    if (!slug) return '';
    return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

export default async function SubCategoryPage({ params }) { 
    
    const { categorySlug, subCategorySlug } = params; 
    // const subCategoryName = capitalizeSlug(subCategorySlug); // এখন আর প্রয়োজন নেই

    return (
        // ✅ Header রিমুভ করার জন্য উপরে সামান্য বেশি প্যাডিং (pt-12) যোগ করা হলো
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-500 pt-12">
            
            {/* 1. Page Title and Breadcrumb (❌ সম্পূর্ণ রিমুভ করা হলো) */}
            
            {/* 2. Main Layout Section */}
            <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 dark:bg-gray-900 transition-colors duration-500">
                <div className="flex flex-col lg:flex-row gap-8">
                    
                    {/* A. Left Side (Main Content Area) */}
                    <div className="flex-1 lg:w-3/4">
                        
                        {/* ✅ Block 1: BlogListSlider (Separate) */}
                        <BlogListSlider /> 
                        
                        {/* ✅ Block 2: BlogGridSection (Separate) */}
                        {/* BlogGridSection-এ subCategorySlug prop পাস করা হলো */}
                        <BlogGridSection subCategorySlug={subCategorySlug} />
                    </div>
                    
                    {/* B. Right Side (Sidebar) */}
                    <aside className="lg:w-1/4 space-y-8">
                        
                        {/* 1. Follow Us Component */}
                        <SidebarFollowUs />

                        {/* 2. Newsletter Component (Design ছিল BlogListNewsletter) */}
                        <BlogListNewsletter />

                        {/* 3. Popular Posts Component (subCategorySlug prop পাস করা হলো) */}
                        <SidebarPopularPosts subCategorySlug={subCategorySlug} />

                    </aside>
                       
                </div>
            </section>
        </div>
    );
}