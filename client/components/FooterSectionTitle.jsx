// components/FooterSectionTitle.js
import React from 'react';

// Tailwind CSS classes for the title element
const titleClasses = "text-lg font-bold mb-5 border-b-2 border-red-600 dark:border-green-400 pb-1 text-black dark:text-dark-text";

/**
 * Renders the title for a footer section.
 * @param {string} title The text to display as the section title.
 */
const FooterSectionTitle = ({ title }) => {
    return (
        <h4 className={titleClasses}>
            {title}
        </h4>
    );
};

export default FooterSectionTitle;