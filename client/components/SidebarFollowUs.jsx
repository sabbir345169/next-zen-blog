// components/SidebarFollowUs.jsx
"use client";
import React from "react";
import { Users } from "lucide-react";

export default function SidebarFollowUs() { // <-- অবশ্যই Default Export থাকতে হবে
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 border-b pb-2 border-gray-200 dark:border-gray-700 flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-600 dark:text-teal-400" />
                Follow Us
            </h3>
            <div className="flex space-x-3 text-lg font-semibold text-gray-700 dark:text-gray-300">
                {/* সোশ্যাল আইকন ডেমো */}
                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-red-100 dark:hover:bg-teal-900 transition cursor-pointer">F</div>
                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-red-100 dark:hover:bg-teal-900 transition cursor-pointer">T</div>
                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-red-100 dark:hover:bg-teal-900 transition cursor-pointer">I</div>
                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-red-100 dark:hover:bg-teal-900 transition cursor-pointer">P</div>
            </div>
        </div>
    );
}