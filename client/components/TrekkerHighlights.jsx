"use client";
import { ArrowRight, Star, User } from "lucide-react";

// TrekkerHighlights.jsx
// import Image from 'next/image'; // FIX: next/image এর পরিবর্তে <img> ব্যবহার করা হলো

const highlight = {
    name: "Maria Angelica",
    title: "My incredible 3-month journey through Turkey",
    quote: "A transformative journey through ancient history and breathtaking landscapes. From the hot air balloons of Cappadocia to the bustling Grand Bazaar, Turkey is a must-see.",
    profilePic: "trekker_profile.jpg",
    mainImage: "trekker_highlight.jpg",
    sideImage: "trekker_highlight_mosque.jpg"
};

export default function TrekkerHighlights() {
    const basePath = "/Assets/images/";

    return (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 dark:bg-gray-900 transition-colors duration-500">
            <h2 className="text-3xl font-bold dark:text-gray-100 text-gray-900 mb-10">Trekker&apos;s Highlights</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center bg-gray-50 dark:bg-gray-800 p-8 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700">
                
                {/* বাম পাশের টেক্সট কন্টেন্ট */}
                <div className="lg:col-span-1 space-y-6">
                    {/* প্রোফাইল এবং রেটিং */}
                    <div className="flex items-center">
                        <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4 border-2 border-red-500 dark:border-teal-400">
                            <img
                                src={`${basePath}${highlight.profilePic}`}
                                alt={highlight.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div>
                            <p className="font-bold text-lg text-gray-900 dark:text-gray-100">{highlight.name}</p>
                            <div className="flex items-center text-yellow-500">
                                <Star className="w-4 h-4 fill-yellow-500" />
                                <Star className="w-4 h-4 fill-yellow-500" />
                                <Star className="w-4 h-4 fill-yellow-500" />
                                <Star className="w-4 h-4 fill-yellow-500" />
                                <Star className="w-4 h-4 fill-yellow-500" />
                            </div>
                        </div>
                    </div>

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-teal-400">{highlight.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 italic border-l-4 border-red-500 dark:border-teal-400 pl-4">
                        &quot;{highlight.quote}&quot;
                    </p>
                    
                    <button className="flex items-center text-red-500 dark:text-teal-400 font-semibold hover:underline">
                        Read Full Story <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                </div>

                {/* ডান পাশের ইমেজ গ্যালারি */}
                <div className="lg:col-span-2 relative h-[400px] flex justify-center items-center">
                    {/* মেইন ইমেজ */}
                    <div className="relative w-2/3 h-full">
                        <img
                            src={`${basePath}${highlight.mainImage}`}
                            alt="Main trekker highlight image"
                            className="w-full h-full object-cover rounded-2xl shadow-2xl"
                        />
                    </div>
                    {/* ছোট সাইড ইমেজ */}
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1/3 h-2/5 translate-x-1/4 hidden md:block">
                        <img
                            src={`${basePath}${highlight.sideImage}`}
                            alt="Side highlight image"
                            className="w-full h-full object-cover rounded-2xl shadow-xl border-4 border-white dark:border-gray-800"
                        />
                         <div className="absolute inset-0 bg-black/20 rounded-2xl"></div>
                         <p className="absolute bottom-3 left-3 text-white font-medium text-sm">Tour Highlights</p>
                    </div>
                </div>
            </div>
        </section>
    );
}