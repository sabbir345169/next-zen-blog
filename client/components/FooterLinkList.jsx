// components/FooterLinkList.js
import Link from "next/link";
import React from "react";

// Tailwind CSS classes for individual links (including hover effects)
const linkClasses = "transition duration-300 hover:text-red-600 dark:hover:text-green-400 px-2 py-1 rounded block";

/**
 * Renders a list of links for a footer section.
 * @param {Array<{href: string, label: string}>} links An array of link objects.
 */
const FooterLinkList = ({ links }) => {
    return (
        <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-400">
            {links.map((link, index) => (
                <li key={index}>
                    <Link href={link.href} className={linkClasses}>
                        {link.label}
                    </Link>
                </li>
            ))}
        </ul>
    );
};

export default FooterLinkList;