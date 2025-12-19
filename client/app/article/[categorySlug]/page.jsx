import ArticlePageWrapper from "./ArticlePageWrapper.jsx";
import React from "react";

// File: app/article/[categorySlug]/page.jsx (No changes)


// এটি এখন একটি Next.js সার্ভার কম্পোনেন্ট (SC)
// params এখন নিরাপদে অ্যাক্সেস করা যাবে
const ArticlesPage = ({ params }) => {
  // ডাইনামিক রুট থেকে categorySlug অ্যাক্সেস
  // params.categorySlug যদি undefined হয়, তবে 'all' ব্যবহার করা হবে (Server Component)
  const currentCategorySlug = params.categorySlug || 'all'; 

  // SC থেকে সরাসরি Client Component (ArticlePageWrapper) এ categorySlug পাস করা হলো
  return (
    <ArticlePageWrapper initialCategorySlug={currentCategorySlug}>
        
        {/* ArticleHeader এবং ArticleSidebar এখানে ব্যবহার করা হয় না */}
        
    </ArticlePageWrapper>
  );
};

export default ArticlesPage;