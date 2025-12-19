// next.config.mjs

/** @type {import('next').NextConfig} */
const nextConfig = {
    // 1. ইমেজ কনফিগারেশন
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                // hostname-এ শুধুমাত্র ডোমেইনের নাম, www বা https নয়
                hostname: 'influencermarketinghub.com', 
                port: '',
                // pathname সেট করুন যদি নির্দিষ্ট পাথ ব্যবহার করতে চান
                pathname: '/wp-content/uploads/**', 
            },
            {
                protocol: 'https',
                hostname: 'placehold.co',
                port: '',
                pathname: '/**',
            },
            // Unsplash ডোমেইন
            {
                protocol: 'https',
                hostname: 'images.unsplash.com', 
                port: '',
                pathname: '/**',
            },
            // ✅ ফিক্সড: Cloudinary ডোমেইন যোগ করা হলো
            {
                protocol: 'https',
                hostname: 'res.cloudinary.com', // ⚠️ এই ডোমেইনটির জন্যই error আসছিল
                port: '',
                pathname: '/**', // Cloudinary এর যেকোনো পাথ ব্যবহারের জন্য
            },
        ],
    },
    
    // 🟢 আন্তর্জাতিকীকরণ (i18n) কনফিগারেশন: আপনার টার্গেট ভাষাগুলো
    i18n: {
        // আপনার টার্গেট করা ভাষাগুলো (আমেরিকা ও ইউরোপের জন্য জনপ্রিয় ভাষা সহ)
        locales: ['en', 'fr', 'es', 'de', 'bn'],
        // ডিফল্ট ভাষা সেট করা হয়েছে ইংরেজি
        defaultLocale: 'en', 
    },

    // অন্যান্য কনফিগারেশন...
};

export default nextConfig;