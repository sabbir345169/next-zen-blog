import DismissibleAdWrapper from "./DismissibleAdWrapper.jsx";

const VerticalSkyscraperAd = () => (
    // Only show on large screens (desktop sidebar)
    <DismissibleAdWrapper 
        slotId="C" 
        defaultSize="w-full h-[600px] max-w-[160px] mx-auto" 
        className="my-4 hidden lg:block"
    >
        <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full h-[600px] bg-cover bg-center rounded-xl border-2 border-blue-500 shadow-xl overflow-hidden group transition duration-300"
            style={{ 
                backgroundImage: "url('https://placehold.co/160x600/4299E1/ffffff?text=SLOT+C%3A+SKYCRAPER%0A%0A--%3E+Cloud+Services+Offer+%3C--')",
                backgroundSize: 'cover'
            }}
            title="Cloud Hosting Services"
        >
            <div className="w-full h-full flex items-center justify-center bg-black/10 group-hover:bg-black/0 transition duration-300">
                <p className="text-center text-xs font-bold text-white bg-black/50 px-2 py-1 rounded transform -rotate-90 whitespace-nowrap">
                    SLOT C: Vertical Skyscraper
                </p>
                <span className="text-xs font-semibold text-white bg-black/50 px-2 py-0.5 rounded absolute bottom-1 right-1 rotate-90 origin-bottom-right">AD</span>
            </div>
        </a>
    </DismissibleAdWrapper>
);

export default VerticalSkyscraperAd;