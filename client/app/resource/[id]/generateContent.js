// -----------------------------------------------------------
// app/resource/[id]/generateContent.js (Updated to include dummy data)
// -----------------------------------------------------------

export const generateArticleContent = (id) => {
    // এই ডেমো ফাংশনটি শুধু নির্দিষ্ট একটি কন্টেন্ট রিটার্ন করবে,
    // তবে আপনি চাইলে `id` অনুযায়ী ডাইনামিক ডেটা লোড করতে পারেন।
    
    const mainArticle = {
        id: id,
        category: 'MARKETING',
        categorySlug: 'marketing',
        subCategory: 'Instagram Marketing Trends',
        title: "13 Instagram Marketing Trends for 2024 You Need to Watch",
        author: "Jacinda Santora",
        date: "August 30th, 2024",
        readingTime: "12 min read",
        heroImage: "https://influencermarketinghub.com/wp-content/uploads/2024/08/13-Instagram-Marketing-Trends-for-2024-You-Need-to-Watch.png",
        
        // Dark Mode Color Update: text-red-600 -> text-purple-400
        content: `
            <p class="mb-6 text-lg text-gray-700 dark:text-gray-300">If you use <span class="text-purple-600 dark:text-purple-400 font-semibold">Instagram for marketing</span>, or you’re considering it, it’s important to stay on top of the latest Instagram marketing trends. As it has such a large user base, it can be really easy to get lost in the noise.</p>
            
            <p class="mb-6 text-lg text-gray-700 dark:text-gray-300">By focusing on the Instagram marketing trends we’ve included here, you’ll be able to build an effective Instagram marketing strategy and create high-quality content that gets your followers excited. This way, you can get more followers, increase engagement, and earn more revenue via the platform. <span class="font-bold">90% of Instagrammers follow a business on the platform.</span></p>

            <h2 id="section-1" class="text-3xl font-extrabold mt-10 mb-4 text-black dark:text-cyan-400">1. Content (Still) Reigns</h2>
            <p class="mb-6">Virtually every year, we highlight how content will play an important role moving forward. So, in 2024, it should come as no surprise that content is still the most important thing to consider when planning your Instagram marketing strategy.</p>
            <p class="mb-6">There are several content marketing tools that can help you create amazing Instagram content, but don’t stress too much over production value. Over the last few years, we’ve seen a trend toward content that feels authentic rather than overly produced.</p>

            <h2 id="section-2" class="text-3xl font-extrabold mt-10 mb-4 text-black dark:text-cyan-400">2. Reels Usage Will Rise</h2>
            <p class="mb-6">Short-form video is dominating social media. You may already be utilizing this form of content, but if you haven’t started using Reels, this is the time to start. TikTok’s popularity is largely why short-form video content has become so popular, so don’t hesitate to repurpose your TikToks for your Instagram Reels content.</p>

            <h2 id="section-3" class="text-3xl font-extrabold mt-10 mb-4 text-black dark:text-cyan-400">3. Working With Relatable Influencers Will Be the Most Effective</h2>
            <p class="mb-6">When it comes to influencer marketing, the best move you can make is to work with creators who are relatable. In the past, companies spent large sums on celebrity endorsements, but today’s audience is looking for more authentic connections. Nano and Micro-Influencers are often the most successful because their audience truly trusts their opinions.</p>

            <h2 id="section-4" class="text-3xl font-extrabold mt-10 mb-4 text-black dark:text-cyan-400">4. More Live Content, Specifically Live Shopping</h2>
            <p class="mb-6">Instagram Live has been popular for a while now, but Live Shopping is the next big thing. Users are eager to buy products they see in real-time, especially when there's an interactive Q&A session before the purchase. This reduces friction and increases conversion rates dramatically.</p>

            <h2 id="section-5" class="text-3xl font-extrabold mt-10 mb-4 text-black dark:text-cyan-400">5. In-App Shopping Too</h2>
            <p class="mb-6">Building an in-app storefront is crucial for maximizing sales directly from the platform. It reduces the steps a user has to take to purchase an item, keeping them within the familiar Instagram ecosystem.</p>
        `,
    };

    const tocItems = [
        "Content (Still) Reigns",
        "Reels Usage Will Rise",
        "Working With Relatable Influencers Will Be the Most Effective",
        "More Live Content, Specifically Live Shopping",
        "In-App Shopping Too"
    ];

    const usefulGuides = [
        { id: 1, title: 'A Step by Step Guide to Web Hosting Services', link: '#' },
        { id: 2, title: 'Website vs Domain vs Web Host: What’s the Difference?', link: '#' },
        { id: 3, title: 'Digital Marketing: For Businesses vs For Nonprofits', link: '#' },
        { id: 4, title: 'A Comprehensive Guide to Social Media Marketing for Nonprofits', link: '#' },
        { id: 5, title: 'What to Do When Rankings Dip', link: '#' },
        { id: 6, title: 'Maximizing Marketing Funds for Nonprofits', link: '#' },
    ];

    const suggestedArticles = [
        { 
            id: 101, 
            title: "TikTok Adds Trend Insights to Creator Analytics", 
            desc: "New feature surfaces trending concepts and search data to guide creators toward...", 
            image: "https://influencermarketinghub.com/wp-content/uploads/2025/09/tiktok-adds-trend-insights.jpg" 
        },
        { 
            id: 102, 
            title: "Live Gifting Earnings Playbook for Creators...", 
            desc: "Live gifting can feel like a slot machine—flashy animations, fuzzy payouts...", 
            image: "https://influencermarketinghub.com/wp-content/uploads/2025/09/live-gifting-playbook.jpg" 
        },
        { 
            id: 103, 
            title: "Kick vs. Twitch vs. YouTube: Which Subscription Split Pays More...", 
            desc: "Creators aren't just asking who has the best split anymore—they're asking how...", 
            image: "https://influencermarketinghub.com/wp-content/uploads/2025/09/kick-vs-twitch-vs-youtube.jpg" 
        },
    ];


    return { mainArticle, tocItems, usefulGuides, suggestedArticles };
};