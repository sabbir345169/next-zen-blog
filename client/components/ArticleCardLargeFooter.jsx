import React from "react";

// components/ArticleCardLargeFooter.jsx

const ArticleCardLargeFooter = ({ category, title, slug, image1, image2 }) => {
    return (
        <article className="bg-white dark:bg-gray-800 rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl dark:hover:shadow-indigo-600/30">
            
            {/* মূল ইমেজ */}
            <div className="h-64 overflow-hidden rounded-t-xl">
                <img 
                    src={image1} 
                    alt={title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
            </div>

            <div className="p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-yellow-400">
                    {category}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-gray-900 dark:text-gray-50 hover:text-indigo-700 dark:hover:text-yellow-500 transition duration-300 cursor-pointer">
                    <a href={`/articles/${slug}`}>{title}</a>
                </h2>
                <p className="mt-3 text-gray-600 dark:text-gray-400 line-clamp-3">
                    An in-depth look at the monumental city planning of Chandigarh and the lesser-known facts about its landscape.
                </p>

                {/* ফুটার/ছোট ইমেজ গ্যালারি */}
                <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700 flex space-x-3">
                    <div className="flex -space-x-2 overflow-hidden">
                        <img 
                            className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-gray-800 object-cover" 
                            src={image2} 
                            alt="Author 1"
                        />
                        <img 
                            className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-gray-800 object-cover" 
                            src="/Assets/images/trekker_highlight_mosque.jpg" 
                            alt="Author 2"
                        />
                    </div>
                    <div className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300">
                        <span>3 Experts shared their thoughts</span>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default ArticleCardLargeFooter;