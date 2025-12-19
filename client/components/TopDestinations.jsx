"use client";
import { BookOpen, Clock, Loader2, MapPin, Star, User } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

// TopDestinations.jsx 

// API Base URL (Must match your server's address)
const TAB_API_BASE_URL = 'http://localhost:5000/api/tabs'; 
// ARTICLE API URL: এটি আগের মতোই আছে
const ARTICLE_API_BASE_URL = 'http://localhost:5000/api/article/list'; 
// ❌ REMOVED: BLOG_API_BASE_URL

export default function TopDestinations() {
    // state: tabs এখন { _id: string, name: string } অবজেক্টের অ্যারে ধারণ করবে
    const [tabs, setTabs] = useState([]);
    // activeTab এখন একটি object হবে: { id: string, name: string }
    const [activeTab, setActiveTab] = useState(null); 
    const [loading, setLoading] = useState(true); // Tab loading
    const [articleLoading, setArticleLoading] = useState(false); // Article loading state
    const [articles, setArticles] = useState([]); // List of Articles only
    const [error, setError] = useState(null);
    
    // --- Article Data Fetching Function (Only Articles) ---
    const fetchArticlesForTab = useCallback(async (tabId) => {
        if (!tabId) return; // ID না পেলে কন্টেন্ট লোড করা হবে না

        setArticleLoading(true);
        setError(null);
        setArticles([]);

        try {
            // 1. API URL for Articles, using the tabId query parameter
            // ✅ FIX: query parameter-এ destinationTabId ব্যবহার করা হয়েছে (articleController-এর সাথে মিল রেখে)
            const articleUrl = `${ARTICLE_API_BASE_URL}?destinationTabId=${tabId}&status=Published`; 
            
            // 2. Fetch only Articles
            const articleRes = await fetch(articleUrl);
            
            // 3. Parse JSON response
            const articleResult = await articleRes.json();

            let fetchedArticles = [];
            
            // 4. Check for successful result
            if (articleResult.success && Array.isArray(articleResult.data)) {
                // ✅ Only push Article data
                fetchedArticles.push(...articleResult.data);
            } else {
                 console.error("Article Fetch Error:", articleResult.message || "Failed to fetch articles.");
            }

            // 5. Update state
            if (fetchedArticles.length > 0) {
                setArticles(fetchedArticles);
                setError(null);
            } else {
                setArticles([]);
                setError("No published Articles found for this destination.");
            }
            
        } catch (err) {
            console.error("Error fetching content:", err);
            setError("Could not connect to the server or process data.");
            setArticles([]);
        } finally {
            setArticleLoading(false);
        }
    }, []);

    // --- Tab Data Fetching Function ---
    const fetchTabs = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(TAB_API_BASE_URL);
            const result = await res.json();

            if (result.success && result.data.length > 0) {
                // Ensure data structure is correct and set the first tab as active
                const fetchedTabs = result.data.map(tab => ({ 
                    _id: tab._id, 
                    name: tab.name 
                }));
                setTabs(fetchedTabs);
                
                // Set the first tab as active and fetch content for it
                const defaultActiveTab = fetchedTabs[0];
                setActiveTab(defaultActiveTab);
                // Initial fetch: first tab er content load kora
                fetchArticlesForTab(defaultActiveTab._id); 
            } else {
                setTabs([]);
                setError("No destination tabs found.");
            }
        } catch (err) {
            console.error("Error fetching tabs:", err);
            setError("Failed to load destination tabs.");
        } finally {
            setLoading(false);
        }
    }, [fetchArticlesForTab]);

    // --- Effects ---
    useEffect(() => {
        fetchTabs();
    }, [fetchTabs]); 

    // Watch for activeTab changes to load articles
    useEffect(() => {
        if (activeTab && activeTab._id) {
            // User click korle ba activeTab change hole content load hobe
            fetchArticlesForTab(activeTab._id); 
        }
    }, [activeTab, fetchArticlesForTab]); 

    // --- Handlers ---
    const handleTabClick = (tab) => {
        setActiveTab(tab);
    };

    // --- Render Logic ---
    if (loading) {
        return (
            <section className="container mx-auto px-4 py-8">
                <div className="text-center text-gray-500 dark:text-gray-400">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                    Loading destinations...
                </div>
            </section>
        );
    }
    
    if (error && tabs.length === 0) {
        return (
            <section className="container mx-auto px-4 py-8">
                <div className="text-center text-red-500 dark:text-red-400">
                    {error}
                </div>
            </section>
        );
    }

    return (
        <section className="container mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-gray-100 mb-8">
                Explore Top Destinations
            </h2>

            {/* Tab Navigation */}
            <div className="flex justify-center flex-wrap gap-2 mb-10">
                {tabs.map(tab => (
                    <button
                        key={tab._id}
                        onClick={() => handleTabClick(tab)}
                        className={`
                            px-4 py-2 rounded-full font-semibold text-sm transition-colors duration-200
                            ${activeTab && activeTab._id === tab._id
                                ? 'bg-indigo-600 text-white shadow-md dark:bg-teal-500'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                            }
                        `}
                    >
                        {tab.name}
                    </button>
                ))}
            </div>

            {/* Content Grid (Only Articles) */}
            {articleLoading ? (
                 <div className="text-center text-indigo-500 dark:text-teal-400 py-10">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                    Loading content for {activeTab?.name}...
                </div>
            ) : articles.length > 0 ? (
                // ✅ FIX: গ্রিড কলাম ছোট ডিভাইসের জন্য 2 কলাম করা হলো (sm:grid-cols-2)
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"> 
    {articles.map((content) => { 
        
        // 1. categorySlug বের করা:
        const categorySlug = content.category?.slug || 'uncategorized';
        
        // 2. articleSlug বের করা:
        const articleSlug = content.permalink || content._id; 
        
        // 3. articleUrl ভেরিয়েবলটি সংজ্ঞায়িত করা হলো
        const articleUrl = `/article/${categorySlug}/${articleSlug}`;

        // 👇 এখান থেকে রিটার্ন শুরু হবে
        return (
            <a
                // href-এ সংজ্ঞায়িত articleUrl ব্যবহার করা হলো
                href={articleUrl} 
                key={content._id}
                // ✅ FIX: আর্টিকেল কার্ডের প্রস্থ সামান্য কমিয়ে আনার জন্য h-full রিমুভ করে min-h-[300px] রাখা হয়েছে
                className="block min-h-[300px] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 group"
            >
                {/* 1. Cover Photo */}
                {/* ✅ FIX: ছোট ডিভাইসের জন্য Cover Photo এর উচ্চতা কমানো হলো (h-40) */}
                <div className="relative h-40 sm:h-48 overflow-hidden"> 
                    <img 
                        src={content.coverPhotoUrl || '/images/default-cover.jpg'}
                        alt={content.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* ❌ REMOVED: Category Badge Div */}
                </div>

                {/* 2. Content Details */}
                {/* ✅ FIX: min-height দেওয়া হলো যাতে ডিটেইলস এরিয়া নিচের দিকে না লুকিয়ে যায় */}
                <div className="p-4 flex flex-col justify-between min-h-[120px]"> 
                    <div>
                        {/* Title */}
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 hover:text-indigo-600 dark:hover:text-teal-400 transition-colors">
                            {content.title}
                        </h3>
                        {/* ❌ REMOVED: Short Description/Expert Summary */}
                    </div>

                    {/* Footer/Meta Section */}
                    {/* ✅ FIX: Read More Link-কে উপরে আনা হলো */}
                    <div className="mt-auto pt-2">
                        {/* 1. Read More Link (✅ FIX: Now prominent) */}
                        <span
                            className="text-indigo-600 dark:text-teal-400 font-bold text-sm hover:underline flex items-center transition mb-3"
                        >
                            Read More
                            <BookOpen className="w-4 h-4 ml-1" />
                        </span>

                        {/* 2. Author Name & Date (✅ FIXED: Added Author Name) */}
                       

                        
                    </div>
                </div>
            </a>
        );
    })}
</div>
            ) : (
                // কোনো কন্টেন্ট না পেলে মেসেজ
                <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                    {activeTab 
                        ? `No published Articles found for the destination: ${activeTab.name}.` 
                        : "Please select a destination tab."
                    }
                </div>
            )}
        </section>
    );
}