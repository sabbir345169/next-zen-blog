"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// ডেমো ডেটা: ইমেজ ফাইলগুলো এখন public/Assets/ ফোল্ডারে আছে।
// কোডে পাথ: /Assets/programming.png (এটি public ফোল্ডার থেকে শুরু হয়)
const slideData = [
    { id: 1, category: "PROGRAMMING", title: "Future of Web: Next.js & AI Integrations", link: "/post/ai-webdev", image: "/Assets/programming.png" },
    { id: 2, category: "DESIGN", title: "Creative Branding: Mastering Modern Minimalist Design", link: "/post/minimalist-design", image: "/Assets/design.png" },
    { id: 3, category: "FASHION", title: "Autumn Style Guide: Must-Have Jackets and Accessories", link: "/post/autumn-style", image: "/Assets/fasion.png" },
    { id: 4, category: "MARKETING", title: "SEO Secrets: Outranking Competitors in 2025", link: "/post/seo-secrets", image: "/Assets/marketing.png" },
    { id: 5, category: "TRAVELS", title: "European Getaways: Top 5 Hidden Destinations", link: "/post/european-travels", image: "/Assets/travel2.png" },
    { id: 6, category: "FOOD & KITCHEN", title: "Healthy Eating: Quick 30-Minute Recipes", link: "/post/quick-recipes", image: "/Assets/food.png" },
    { id: 7, category: "TECHNOLOGY", title: "5G & Beyond: What's Next for Mobile Connectivity", link: "/post/5g-future", image: "/Assets/technology.png" },
    { id: 8, category: "PROGRAMMING", title: "Rust vs Go: Choosing the Best for High Performance", link: "/post/rust-vs-go", image: "/Assets/programming.png" }, 
    { id: 9, category: "LIFESTYLE", title: "Digital Nomad Life: Working Remotely from Asia", link: "/post/digital-nomad", image: "/Assets/lifestyle.png" },
    { id: 10, category: "DESIGN", title: "UX/UI Trends: Designing for Accessibility", link: "/post/ux-accessibility", image: "/Assets/designing.png" },
    { id: 11, category: "MARKETING", title: "Content Strategy: Generating 10x Organic Traffic", link: "/post/content-strategy", image: "/Assets/marketing.png" },
    { id: 12, category: "TRAVELS", title: "Hidden Gems: Exploring Lesser-Known World Tours", link: "/post/world-tours", image: "/Assets/tuors.png" },
];

const HeroFeatured = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // অটোমেটিক স্লাইড চেঞ্জ করার জন্য useEffect
    useEffect(() => {
        // স্লাইড পরিবর্তনের সময় ৮ সেকেন্ড (8000ms)
        const intervalId = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % slideData.length);
        }, 8000); 

        return () => clearInterval(intervalId); 
    }, []);

    const currentSlide = slideData[currentIndex];

    // framer-motion variants
    const textVariants = {
        initial: { y: 20, opacity: 0 },
        animate: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut", delay: 0.2 } },
        exit: { y: -20, opacity: 0, transition: { duration: 0.4, ease: "easeIn" } },
    };

    const imageVariants = {
        initial: { scale: 1.05, opacity: 0.8, filter: 'grayscale(100%)' }, 
        animate: { scale: 1, opacity: 1, filter: 'grayscale(0%)', transition: { duration: 5, ease: "easeInOut" } }, 
    }

    const getDynamicDescription = (category) => {
        switch (category) {
            case "PROGRAMMING":
                return "Explore the latest in coding, frameworks, and AI-driven development. Essential knowledge for modern web developers.";
            case "TRAVELS":
                return "Discover hidden gems and plan your next big global adventure. Travel like a local, not a tourist.";
            case "MARKETING":
                return "Unlock high-impact strategies to dominate the digital landscape. Learn SEO, social media, and content mastery.";
            case "DESIGN":
                return "Master the principles of modern UX/UI and graphic design to create stunning user experiences.";
            case "FOOD & KITCHEN":
                return "Quick, healthy, and delicious recipes from around the world. Elevate your culinary skills effortlessly.";
            case "FASHION":
                return "Stay up-to-date with the latest trends and create your perfect personal style statement.";
            case "TECHNOLOGY":
                return "Dive deep into the world of tech innovation, from 5G to quantum computing breakthroughs.";
            case "LIFESTYLE":
                return "Tips and guides for achieving work-life balance, productivity, and personal growth.";
            default:
                return "Stay ahead of the curve with our expert analysis on current trends and industry insights.";
        }
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="px-5 md:px-12 lg:px-28 mb-20 pt-10"
        >
            <Link href={currentSlide.link} passHref>
                <div 
                    // ছোট ডিভাইসের জন্য 'aspect-[16/10]' ব্যবহার করা হয়েছে, যা প্রস্থ অনুযায়ী উচ্চতাকে পরিবর্তন করে।
                    // বড় স্ক্রিনের জন্য 'md:h-[500px]' ব্যবহার করা হয়েছে যাতে ব্যানারটি বড় এবং আকর্ষণীয় দেখায়।
                    className="relative w-full aspect-[16/10] md:h-[500px] overflow-hidden rounded-xl cursor-pointer 
                                shadow-2xl transition-all duration-500 group border-4 border-transparent hover:border-red-600 dark:hover:border-green-400"
                >
                    <AnimatePresence initial={false} mode="wait">
                        <motion.div
                            key={currentSlide.id}
                            className="absolute inset-0"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.0 }}
                        >
                            <motion.div
                                key={`img-${currentSlide.id}`}
                                initial="initial"
                                animate="animate"
                                variants={imageVariants}
                                className="w-full h-full"
                            >
                                <Image
                                    // object-cover ব্যবহার করা হয়েছে যাতে ইমেজটি পুরো কন্টেইনারটি ঢেকে দেয়,
                                    // যা Hero Banner-এর জন্য আদর্শ। (প্রয়োজন হলে সামান্য ক্রপিং হতে পারে)
                                    src={currentSlide.image} 
                                    alt={currentSlide.title}
                                    fill
                                    priority
                                    sizes="(max-width: 1200px) 100vw, 1200px"
                                    className="object-cover"
                                    // ইমেজ লোড না হলে ডিবাগিং-এর জন্য onError হ্যান্ডলার যোগ করা হলো
                                    onError={(e) => {
                                        console.error(`ERROR: Failed to load image at path: ${currentSlide.image}. Please check the filename and extension in public/Assets/.`, e);
                                        // প্লেসহোল্ডার ইমেজ দেখাবে যদি লোড না হয়
                                        e.currentTarget.src = "https://placehold.co/1200x600/121212/ef4444?text=IMAGE+MISSING";
                                    }}
                                />
                            </motion.div>
                            
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 md:p-10 flex items-end">
                                <motion.div
                                    key={`text-${currentSlide.id}`}
                                    variants={textVariants}
                                    initial="initial"
                                    animate="animate"
                                    exit="exit"
                                    className="text-white max-w-3xl"
                                >
                                    <p className="text-sm font-semibold uppercase tracking-widest text-red-400 dark:text-green-400 mb-2">
                                        {currentSlide.category}
                                    </p>
                                    <h2 className="text-3xl md:text-5xl font-extrabold mb-3 leading-tight group-hover:text-red-300 dark:group-hover:text-green-300 transition-colors duration-300">
                                        {currentSlide.title}
                                    </h2>
                                    <p className="text-base md:text-lg mb-4 hidden sm:block">
                                        {getDynamicDescription(currentSlide.category)}
                                    </p>
                                    <div className="text-sm font-medium opacity-80">
                                        Read Now <span aria-hidden="true">&rarr;</span>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    <div className="absolute bottom-5 right-5 flex space-x-2 z-10">
                        {slideData.map((_, index) => (
                            <button
                                key={index}
                                onClick={(e) => {
                                    e.preventDefault(); 
                                    setCurrentIndex(index);
                                }}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                    index === currentIndex 
                                        ? 'bg-red-600 dark:bg-green-400 w-5' 
                                        : 'bg-white/50 hover:bg-white'
                                }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default HeroFeatured;
