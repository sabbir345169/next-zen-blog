import DismissibleAdWrapper from "./DismissibleAdWrapper.jsx";

const StickyFooterAd = () => (
    <DismissibleAdWrapper 
        slotId="D" 
        defaultSize="w-full h-16"
        isFixed={true}
        className="fixed bottom-0 left-0 z-50 shadow-2xl border-t-4 border-yellow-500"
    >
        <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full h-16 bg-yellow-400 dark:bg-yellow-700/80 flex items-center justify-center transition duration-300 hover:bg-yellow-500 dark:hover:bg-yellow-600"
            title="Limited Time Deal!"
        >
            <p className="text-center font-extrabold text-yellow-900 dark:text-yellow-100 text-sm md:text-base flex items-center space-x-2">
                <span className="text-red-600 dark:text-red-400 text-lg">🔥</span>
                <span>SLOT D: Sticky Footer AD - Save 40% on all VPN Subscriptions!</span>
                <span className="text-xs font-medium bg-black text-white px-2 py-0.5 rounded">Click Here</span>
            </p>
        </a>
    </DismissibleAdWrapper>
);

export default StickyFooterAd;