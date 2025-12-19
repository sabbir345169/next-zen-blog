import Link from "next/link";
import React from "react";

/**
 * Footer-এর একটি কলামের টাইটেল এবং লিঙ্কগুলির তালিকা দেখানোর জন্য কম্পোনেন্ট।
 * @param {string} title - কলামের টাইটেল (যেমন: "About Us").
 * @param {Array<{href: string, label: string}>} links - লিঙ্ক অবজেক্টের একটি অ্যারে.
 * @param {string} linkClasses - লিঙ্কগুলির জন্য Tailwind CSS ক্লাস.
 */
const FooterColumn = ({ title, links, linkClasses }) => {
    return (
        <div>
            {/* কলামের হেডিং: h4 ট্যাগ */}
            <h4 className="text-lg font-bold mb-5 border-b-2 border-red-600 dark:border-green-400 pb-1 text-black dark:text-dark-text">
                {title}
            </h4>
            
            {/* লিঙ্কগুলির তালিকা: ul ট্যাগ */}
            <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-400">
                {links.map((link, index) => (
                    <li key={index}>
                        <Link href={link.href} className={linkClasses}>
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default FooterColumn;