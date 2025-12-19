import React from "react";

// components/SidebarCustomAd.jsx

const SidebarCustomAd = () => {
    // Image Path: /Assets/images/hero_small_bottom.jpg
    const imagePath = "/Assets/images/hero_small_bottom.jpg";
    
    return (
        <div className="rounded-lg overflow-hidden shadow-xl dark:shadow-2xl dark:shadow-pink-500/30 transition duration-500">
            <div className="relative">
                <img 
                    src={imagePath} 
                    alt="Travel Ad" 
                    className="w-full h-32 object-cover"
                />
                <div className="absolute inset-0 bg-pink-600/60 dark:bg-pink-800/70"></div>
            </div>
            <div className="p-6 bg-pink-50 dark:bg-gray-700">
                <h3 className="text-xl font-bold text-pink-800 dark:text-pink-300 mb-2">
                    Adventure Awaits!
                </h3>
                <p className="text-pink-700 dark:text-pink-200 text-sm">
                    Book your next trekking trip now and get 20% off with code **TREK20**.
                </p>
                <button className="mt-4 w-full py-2 bg-pink-600 text-white rounded-lg text-sm font-semibold hover:bg-pink-700 dark:bg-pink-500 dark:hover:bg-pink-600 transition duration-300">
                    Explore Deals
                </button>
            </div>
        </div>
    );
};

export default SidebarCustomAd;