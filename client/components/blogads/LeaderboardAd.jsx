import DismissibleAdWrapper from "./DismissibleAdWrapper";

const LeaderboardAd = () => (
    <DismissibleAdWrapper 
        slotId="A" 
        defaultSize="w-full h-24 max-w-[728px] mx-auto"
        className="my-6"
    >
        <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full h-24 bg-cover bg-center rounded-lg border-2 border-red-500 shadow-xl overflow-hidden group transition duration-300 transform hover:scale-[1.01]"
            style={{ 
                backgroundImage: "url('https://placehold.co/728x90/E53E3E/ffffff?text=SLOT+A%3A+LEADERBOARD+AD%0A--%3E+Premium+Hosting+Offer+Click+Here+%3C--')",
                backgroundSize: 'cover'
            }}
            title="Premium Hosting Offer"
        >
            <div className="w-full h-full flex items-center justify-center bg-black/10 group-hover:bg-black/0 transition duration-300">
                <span className="text-xs font-semibold text-white bg-black/50 px-2 py-0.5 rounded absolute bottom-1 right-1">AD</span>
            </div>
        </a>
    </DismissibleAdWrapper>
);

export default LeaderboardAd;