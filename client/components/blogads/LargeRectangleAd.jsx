import DismissibleAdWrapper from "./DismissibleAdWrapper";

const LargeRectangleAd = () => (
    <DismissibleAdWrapper 
        slotId="B" 
        defaultSize="w-full h-72 max-w-[336px] mx-auto" 
        className="my-8"
    >
        <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full h-full bg-cover bg-center rounded-lg border-2 border-teal-500 shadow-xl overflow-hidden group"
            style={{ 
                backgroundImage: "url('https://placehold.co/336x280/38B2AC/ffffff?text=SLOT+B%3A+LARGE+RECTANGLE%0A%0A--%3E+Master+React+in+20+Days+%3C--')",
                backgroundSize: 'cover'
            }}
            title="React Masterclass"
        >
            <div className="w-full h-full flex items-center justify-center bg-black/10 group-hover:bg-black/0 transition duration-300">
                <span className="text-xs font-semibold text-white bg-black/50 px-2 py-0.5 rounded absolute bottom-1 right-1">AD</span>
            </div>
        </a>
    </DismissibleAdWrapper>
);

export default LargeRectangleAd;