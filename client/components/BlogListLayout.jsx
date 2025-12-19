import React from "react";
// BlogListLayout এখন আর "use client" দরকার নেই, কারণ এটি এখন কোনো state বা hook ব্যবহার করে না।
// এটি এখন একটি সাধারণ Server Component হতে পারে।

// BlogGridSection এবং BlogSidebarSection এই লেআউট কম্পোনেন্টের মাধ্যমে পাঠানো হবে
export default function BlogListLayout({ children }) {

    return (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 dark:bg-gray-900 transition-colors duration-500">
            <div className="flex flex-col lg:flex-row gap-8">
                
                {/* 2/3 অংশ: BlogGridSection এখানে আসবে */}
                {children[0]} 

                {/* 1/3 অংশ: BlogSidebarSection এখানে আসবে */}
                {children[1]}
                
            </div>
        </section>
    );
}