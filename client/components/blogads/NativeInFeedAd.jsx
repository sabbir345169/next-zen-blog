import DismissibleAdWrapper from "./DismissibleAdWrapper.jsx";
import { Zap } from "lucide-react";

const NativeInFeedAd = () => (
    <DismissibleAdWrapper 
        slotId="E" 
        defaultSize="w-full"
        className="my-8 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg border border-red-500/50 dark:border-red-500/30 shadow-lg hover:shadow-xl transition-shadow duration-300"
        placeholderText="[📚 Related Content Placeholder: 'Next.js Advanced Data Fetching Guide']"
    >
        <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-start space-x-4 group"
            title="Accelerate Your Next.js Skills"
        >
            <Zap className="w-8 h-8 text-red-500 mt-1 flex-shrink-0 group-hover:text-red-600 transition" />
            <div className='flex-1'>
                <h4 className="text-xl font-extrabold text-gray-900 dark:text-white group-hover:text-red-500 transition cursor-pointer leading-snug">
                    SLOT E: Native Ad - 🚀 Accelerate Next.js Development with Vercel!
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Deploy your Next.js application in seconds with zero configuration. Get started for free today.
                </p>
                <span className="text-xs text-red-600 dark:text-red-400 uppercase font-bold bg-red-100 dark:bg-red-900/20 px-2 py-1 rounded mt-2 inline-block border border-red-300 dark:border-red-700">
                    Sponsored Link
                </span>
            </div>
        </a>
    </DismissibleAdWrapper>
);

export default NativeInFeedAd;