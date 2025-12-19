import ClientArticleWrapper from "./ClientArticleWrapper";
import Image from "next/image";
import Link from "next/link";
import { generateArticleContent } from "./generateContent";

// -----------------------------------------------------------
// app/resource/[id]/page.jsx
// -----------------------------------------------------------

// -----------------------------------------------------------
// 🚨 SEO: generateMetadata Next.js 13+ এর জন্য (Server Component)
// -----------------------------------------------------------

export async function generateMetadata({ params }) {
    const { mainArticle } = generateArticleContent(params.id);

    // মেটা ডেসক্রিপশন হিসেবে কন্টেন্টের প্রথম ১৫০ অক্ষর ব্যবহার
    const metaDescription = mainArticle.content.substring(0, 150).replace(/<[^>]*>?/gm, "") + '...'; 

    return {
        title: mainArticle.title,
        description: metaDescription,
        openGraph: {
            images: [mainArticle.heroImage],
        },
    };
}


// -----------------------------------------------------------
// 🚨 Main Resource Page Component (Server Component)
// -----------------------------------------------------------

const ResourcePage = ({ params }) => {
    const { mainArticle, tocItems, usefulGuides, suggestedArticles } = generateArticleContent(params.id);

    return (
        <div className="bg-white dark:bg-gray-950 min-h-screen pt-10 pb-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Breadcrumb (স্ক্রিনশট অনুযায়ী) */}
                {/* New Color: text-red-600 -> text-cyan-600 dark:text-purple-400 */}
                <nav className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                    <Link href="/">Home</Link> / 
                    <Link href={`/category/${mainArticle.categorySlug}`}>{mainArticle.category}</Link> / 
                    <span className="font-semibold text-cyan-600 dark:text-purple-400">{mainArticle.subCategory}</span>
                </nav>

                {/* Article Wrapper - এটি ক্লায়েন্ট কম্পোনেন্ট লোড করবে */}
                <ClientArticleWrapper 
                    mainArticle={mainArticle}
                    tocItems={tocItems}
                    usefulGuides={usefulGuides}
                    suggestedArticles={suggestedArticles}
                />
            </div>
        </div>
    );
};

export default ResourcePage;