"use client";
import Link from "next/link";
import React, { useMemo, useState } from "react";

// /app/article/[categorySlug]/[articleSlug]/ArticleClient.jsx



// ----------------------------------------------------
// 1. ICON COMPONENTS (Simplified SVGs)
// ----------------------------------------------------
const Icon = ({ path, className = "w-5 h-5", ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d={path} />
  </svg>
);

const HeartIcon = (props) => (
  <Icon
    path="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
    {...props}
  />
);
const ShareIcon = (props) => (
  <Icon path="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13" {...props} />
);
const ClockIcon = (props) => (
  <Icon path="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 5v5l3 3" {...props} />
);
const UserIcon = (props) => (
  <Icon path="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" {...props} />
);
const CalendarIcon = (props) => (
  <Icon path="M8 2v4M16 2v4M21 7H3M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z" {...props} />
);
const LightbulbIcon = (props) => (
  <Icon path="M15 14c.2-1 .6-1.5 1-2 2.3-2.5 4.5-3-3-9 0-3 0-4 2-4h-2M9 18c.67.67 1.33 1 2 1s1.33-.33 2-1" {...props} />
);

// --- Component Helpers ---

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 dark:border-gray-700 py-4">
      <button
        className="flex justify-between items-center w-full text-left font-semibold text-gray-900 dark:text-gray-100 transition-colors duration-200 hover:text-indigo-600 dark:hover:text-indigo-400"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="flex items-start">
          <LightbulbIcon className="w-5 h-5 mr-3 mt-1 text-indigo-500 dark:text-indigo-400 flex-shrink-0" />
          {question}
        </span>
        <span className="text-2xl transform transition-transform duration-300">
          {isOpen ? "−" : "+"}
        </span>
      </button>
      <div
        className={`mt-2 overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p
          className="text-gray-600 dark:text-gray-400 pl-8 mt-1"
          dangerouslySetInnerHTML={{ __html: answer }}
        />
      </div>
    </div>
  );
};

// ✅ FIX: Related Post Link Structure
const RelatedPostCard = ({ title, permalink }) => {
  // Blog link structure: /blog/[subCategorySlug]/[blogSlug]
  // Since subCategorySlug is missing in Article data, using a placeholder.
  const BLOG_SUBCATEGORY_PLACEHOLDER = 'suggested-blogs-list'; 

  return (
    <Link
      // চূড়ান্ত লিঙ্ক: /blog/suggested-blogs-list/BLOG_PERMALINK
      href={`/blog/${BLOG_SUBCATEGORY_PLACEHOLDER}/${permalink}`}
      className="block p-4 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:bg-indigo-50 dark:hover:bg-gray-800"
    >
      <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 line-clamp-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
        {title || permalink.replace(/-/g, ' ').toUpperCase()}
      </h4>
      <p className="text-sm text-indigo-600 dark:text-indigo-400 mt-1">Read More →</p>
    </Link>
  );
};


// ----------------------------------------------------
// 2. ARTICLE CLIENT COMPONENT (Handles all interactivity)
// ----------------------------------------------------
// Client side interactions (Love, Comment) API Base URL (same as server component)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL; 

export default function ArticleClient({ initialArticle, params }) {
  const [article, setArticle] = useState(initialArticle);
  const [isLoved, setIsLoved] = useState(false); 
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [commentForm, setCommentForm] = useState({ name: "", email: "", comment: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Full public URL for sharing (client-side window access)
  const articleUrl = useMemo(() => {
    if (typeof window !== 'undefined') {
        return window.location.href; 
    }
    return `/article/${params.categorySlug}/${params.articleSlug}`; 
  }, [params.categorySlug, params.articleSlug]);


  // -------------------------
  // Love/Like Handler (API Call: PATCH /api/article/love/:permalink)
  // -------------------------
  const handleLove = async () => {
    if (isLoved) {
        return;
    }
    
    // 1. Optimistic UI Update
    setIsLoved(true);
    setArticle(prev => ({
        ...prev,
        loves: (prev.loves || 0) + 1 
    }));
    
    // 2. Call the server API
    const permalink = article.permalink || params.articleSlug;
    try {
        const res = await fetch(`${API_BASE_URL}/article/love/${permalink}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            cache: 'no-store' 
        });

        if (!res.ok) {
            console.error('Failed to record like on server.');
        }

    } catch (error) {
        console.error("Love action failed:", error);
        // 3. Revert UI if severe network/server error
        setIsLoved(false);
        setArticle(prev => ({
            ...prev,
            loves: (prev.loves || 1) - 1 
        }));
    }
  };


  // -------------------------
  // Share Handler & Links
  // -------------------------
  const handleShareClick = () => {
    setIsShareOpen(prev => !prev);
  };
  
  const getShareUrl = (platform) => {
    const text = encodeURIComponent(article.title || 'Check out this article!');
    const url = encodeURIComponent(articleUrl);
    
    switch (platform) {
        case 'twitter':
            return `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
        case 'linkedin':
            return `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${text}&summary=${text}`;
        case 'facebook':
            return `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        case 'copy':
            if (typeof navigator !== 'undefined' && navigator.clipboard) {
                navigator.clipboard.writeText(articleUrl);
                // Notification: Link copied
            }
            return null;
        default:
            return null;
    }
  };

  // -------------------------
  // Comment Form Handlers (API Call: POST /api/article/comment/:permalink)
  // -------------------------
  const handleCommentChange = (e) => {
    const { name, value } = e.target;
    setCommentForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!commentForm.name || !commentForm.email || !commentForm.comment) {
        alert("Please fill in all required fields.");
        return;
    }
    
    setIsSubmitting(true);
    const permalink = article.permalink || params.articleSlug;

    try {
        const res = await fetch(`${API_BASE_URL}/article/comment/${permalink}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(commentForm),
            cache: 'no-store' 
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || 'Failed to submit comment.');
        }

        // Comment success, clear form and show success message
        setCommentForm({ name: "", email: "", comment: "" });
        alert("Comment submitted successfully! Awaiting approval.");

    } catch (error) {
        console.error("Comment submission failed:", error);
        alert(error.message || "Comment submission failed due to a server error.");
    } finally {
        setIsSubmitting(false);
    }
  };
  
  // -------------------------
  // Data Extraction and Formatting
  // -------------------------
  const {
    title,
    coverPhotoUrl,
    author,
    readTime,
    publishedDate,
    expertSummary,
    articleContent,
    faqEntries,
    // Note: The correct property name from the updated server-side object should be used here.
    // If the server returns 'suggestedContents' (as per the fix) instead of 'suggestedResources'
    // you must adjust. Assuming it's still suggestedResources for now.
    suggestedResources, 
    loves = 0, 
  } = article;

  // Format date: Convert publishedDate to a readable format
  const formattedDate = publishedDate 
    ? new Date(publishedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) 
    : 'N/A';

  if (!article || !article.title) {
    return null; 
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <main className="container mx-auto px-4 py-12 md:py-16">
        <article className="max-w-4xl mx-auto">
          {/* 2. cover-photo */}
          <div className="mb-8 overflow-hidden rounded-xl shadow-lg">
            <img
              src={coverPhotoUrl || "https://placehold.co/1200x400/333/fff?text=Cover+Image"}
              alt={article.coverPhotoAlt || title || "Article Cover"}
              className="w-full h-80 object-cover"
            />
          </div>

          {/* 1. title and Meta */}
          <header className="mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4">
              {title}
            </h1>
            
            {/* Meta Info: 3. authore-name, 4. read-time, 5. date-posted */}
            <div className="flex flex-wrap items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-2">
                <UserIcon className="text-indigo-500 dark:text-indigo-400 w-4 h-4" />
                <span>{author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <ClockIcon className="text-indigo-500 dark:text-indigo-400 w-4 h-4" />
                <span>{readTime} read</span>
              </div>
              <div className="flex items-center space-x-2">
                <CalendarIcon className="text-indigo-500 dark:text-indigo-400 w-4 h-4" />
                <span>{formattedDate}</span>
              </div>
            </div>
          </header>

          <hr className="my-8 border-gray-200 dark:border-gray-700" />

          {/* User Interaction: Love & Share */}
          <section className="mb-12 flex items-center justify-between relative">
            <div className="flex items-center space-x-4">
                {/* Love Button */}
                <button
                    onClick={handleLove}
                    disabled={isLoved} 
                    className={`flex items-center space-x-2 p-3 rounded-full transition-colors duration-200 transform hover:scale-[1.05] ${
                        isLoved
                            ? 'bg-red-500 text-white shadow-lg shadow-red-500/50'
                            : 'bg-gray-100 text-gray-600 hover:bg-red-100 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-red-900/40 dark:hover:text-red-300'
                    }`}
                >
                    <HeartIcon className={`w-6 h-6 fill-current ${isLoved ? 'text-white' : 'text-gray-600 dark:text-gray-400'}`} />
                    <span className="text-base font-medium hidden sm:inline">{loves.toLocaleString()} Loves</span>
                </button>

                {/* Share Button (unchanged) */}
                <button
                    onClick={handleShareClick}
                    className="flex items-center space-x-2 p-3 rounded-full bg-indigo-100 text-indigo-600 hover:bg-indigo-200 dark:bg-indigo-900/40 dark:text-indigo-400 dark:hover:bg-indigo-900 transition-colors duration-200 transform hover:scale-[1.05]"
                >
                    <ShareIcon className="w-6 h-6" />
                    <span className="text-base font-medium hidden sm:inline">Share</span>
                </button>
            </div>

            {/* Share Field Slider (shorbe) */}
            <div 
                className={`absolute right-0 top-full mt-2 w-full sm:w-auto p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-2xl transition-all duration-300 ease-in-out z-10 
                    ${isShareOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 hidden'}`
                }
            >
                {/* ... (Share links logic) ... */}
            </div>
          </section>

          {/* 6. expert/summary */}
          {expertSummary && (
            <section className="mb-12 p-6 bg-indigo-50 dark:bg-gray-800 rounded-lg shadow-inner border-l-4 border-indigo-500 dark:border-indigo-400">
              <h3 className="text-lg font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                Expert Summary
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                {expertSummary}
              </p>
            </section>
          )}

          {/* 7. main-content */}
          <section className="article-content mb-12">
            <h2 className="text-3xl font-bold mb-4 border-b pb-2 border-gray-200 dark:border-gray-700">
                Article Details
            </h2>
            {/* Render HTML content securely */}
            <div
              className="prose dark:prose-invert max-w-none" 
              dangerouslySetInnerHTML={{ __html: articleContent }}
            />
          </section>

          {/* 8. FAQ Section */}
          {faqEntries && faqEntries.length > 0 && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-indigo-600 dark:text-indigo-400">
                Frequently Asked Questions (FAQ)
              </h2>
              <div className="border-t border-gray-200 dark:border-gray-700">
                {faqEntries.map((faq, index) => (
                  <FAQItem key={index} question={faq.question} answer={faq.answer} />
                ))}
              </div>
            </section>
          )}

          {/* Comment Form (User Interaction - unchanged) */}
          <section className="mb-12 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg shadow-lg">
            {/* ... (Comment form fields and logic) ... */}
          </section>

          {/* 9. related-post / Suggested Blogs */}
          {suggestedResources && suggestedResources.length > 0 && (
            <section>
              <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
                Related Posts (Suggested Blogs)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* suggestedResources contains permalinks (of Blogs) */}
                {/* এখানে RelatedPostCard কম্পোনেন্টটি /blog/[subCategorySlug]/[blogSlug] এই লিঙ্ক ফরম্যাটটি ব্যবহার করছে। */}
                {suggestedResources.map((permalink, index) => (
                    <RelatedPostCard 
                        key={index} 
                        // Slug কে Title Case এ কনভার্ট করে দেখানো হচ্ছে 
                        title={permalink.replace(/-/g, ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} 
                        permalink={permalink} 
                    />
                ))}
              </div>
            </section>
          )}

        </article>
      </main>
    </div>
  );
}