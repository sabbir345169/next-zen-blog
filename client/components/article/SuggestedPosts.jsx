"use client";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
// Calendar আইকনটি সরিয়ে দেওয়া হলো
import { useEffect, useState } from "react";

// SuggestedPosts.jsx


/**
 * @param {object} props
 * @param {string[]} props.initialSuggestedPermalinks - মূল আর্টিকেল থেকে আসা সাজেস্টেড ব্লগগুলির পার্মালিঙ্ক (article.suggestedResources)
 */
const SuggestedPosts = ({ initialSuggestedPermalinks }) => {
    const [suggestedPosts, setSuggestedPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const suggestedPermalinks = initialSuggestedPermalinks;

    // প্রকাশিত তারিখকে ইংরেজি ফরম্যাটে রূপান্তর
    const formatPublishedDate = (dateString) => {
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
        } catch (e) {
            return "Date Posted";
        }
    };

    useEffect(() => {
        if (!suggestedPermalinks || suggestedPermalinks.length === 0) {
            setSuggestedPosts([]);
            setIsLoading(false);
            return;
        }

        const fetchSuggestedBlogs = async () => {
            setIsLoading(true);
            try {
                const apiUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/article/suggested-blogs-full`;

                const response = await axios.post(apiUrl, {
                    permalinks: suggestedPermalinks,
                });

                if (response.data.success) {
                    setSuggestedPosts(response.data.data);
                } else {
                    console.error("Failed to fetch suggested blogs:", response.data.message);
                    setSuggestedPosts([]);
                }
            } catch (error) {
                console.error("Error during suggested blogs fetch:", error);
                setSuggestedPosts([]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchSuggestedBlogs();
    }, [suggestedPermalinks]);

    // ডার্ক মোড ক্লাস এবং লোডিং স্টেট
    if (isLoading) {
        return (
            <div className="suggested-posts-container bg-gray-50 dark:bg-gray-900 p-6 rounded-lg shadow-xl mt-8">
                <h3 className="text-xl font-bold text-red-600 dark:text-red-500 mb-4 border-b border-red-600 dark:border-red-500 pb-2 uppercase">
                    Suggested Articles
                </h3>
                <p className="text-gray-600 dark:text-gray-400 animate-pulse">
                    Loading suggested articles...
                </p>
            </div>
        );
    }

    if (suggestedPosts.length === 0) {
        return (
            <div className="suggested-posts-container bg-gray-50 dark:bg-gray-900 p-6 rounded-lg shadow-xl mt-8">
                <h3 className="text-xl font-bold text-red-600 dark:text-red-500 mb-4 border-b border-red-600 dark:border-red-500 pb-2 uppercase">
                    Suggested Articles
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                    No suggested articles found for this post.
                </p>
            </div>
        );
    }

    return (
        <div className="suggested-posts-container bg-white dark:bg-gray-900 p-6 rounded-lg shadow-xl mt-8 border border-gray-200 dark:border-gray-800">
            <h3 className="text-xl font-bold text-red-600 dark:text-red-500 mb-4 border-b border-red-600 dark:border-red-500 pb-2 uppercase">
                Suggested Articles
            </h3>
            
            <div className="space-y-6"> {/* পোস্টগুলির মধ্যে ব্যবধান */}
                {suggestedPosts.map((post) => {
                    const subCatSlug = post.subcategory ? post.subcategory.slug : 'default-sub-slug';
                    const postUrl = `/blog/${subCatSlug}/${post.permalink}`;

                    return (
                        <div 
                            key={post._id} 
                            // ছোট স্ক্রিনের জন্য লিস্ট স্টাইল (flex), বড় স্ক্রিনের জন্য কার্ড স্টাইল (block)
                            className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 p-0" 
                        >
                            <Link 
                                href={postUrl} 
                                // default/small: flex (list view), lg: block (card view)
                                className="flex lg:block group"
                            >
                                {/* কভার ফটো */}
                                <div className="relative w-1/3 h-20 sm:h-24 flex-shrink-0 lg:w-full lg:h-40"> 
                                    <Image
                                        src={post.coverPhotoUrl}
                                        alt={post.coverPhotoAlt || post.title}
                                        fill
                                        // ছোট স্ক্রিনের জন্য 33vw, বড় স্ক্রিনের জন্য 100vw
                                        sizes="(max-width: 1024px) 33vw, 100vw" 
                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent"></div>
                                </div>

                                <div className="p-3 lg:p-4 flex flex-col justify-center w-2/3 lg:w-full">
                                    {/* টাইটেল */}
                                    <h4 className="
                                        text-base lg:text-lg 
                                        font-semibold 
                                        text-gray-900 dark:text-white 
                                        group-hover:text-red-600 dark:group-hover:text-red-400 
                                        transition duration-200 
                                        leading-snug lg:leading-tight 
                                        line-clamp-2"
                                    >
                                        {post.title}
                                    </h4>

                                    {/* তারিখ এবং পড়ার সময় */}
                                    <div className="flex items-center text-xs lg:text-sm text-gray-500 dark:text-gray-400 mt-1 lg:mt-2 space-x-2 lg:space-x-3">
                                        <span className="flex items-center">
                                            {formatPublishedDate(post.publishedDate)}
                                        </span>
                                        <span>&bull;</span>
                                        <span>Read Time: {post.readTime} mins</span>
                                    </div>

                                    {/* Read More বাটন - শুধু বড় স্ক্রিনে দেখানোর জন্য */}
                                    <button className="hidden lg:block mt-3 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-full hover:bg-red-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-800">
                                        Read More
                                    </button>
                                </div>
                            </Link>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default SuggestedPosts;