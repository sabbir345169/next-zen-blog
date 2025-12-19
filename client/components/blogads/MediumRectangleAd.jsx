import DismissibleAdWrapper from "./DismissibleAdWrapper.jsx";

// Fixed: Removed the backslash (\) after () =>
const MediumRectangleAd = () => (
    <div className='flex justify-center'>
        <DismissibleAdWrapper 
            slotId="H" 
            defaultSize="w-full h-[250px] max-w-[300px] mx-auto"
            className="mt-6"
        >
            <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full h-[250px] bg-cover bg-center rounded-xl border-2 border-purple-500 shadow-xl overflow-hidden group transition duration-300"
                style={{ 
                    backgroundImage: "url('https://placehold.co/300x250/805AD5/ffffff?text=SLOT+H%3A+MREC+AD%0A%0A--%3E+Hire+Top+Developers+%3C--')",
                    backgroundSize: 'cover'
                }}
                title="Hiring Solutions"
            >
                <div className="w-full h-full flex items-center justify-center bg-black/10 group-hover:bg-black/0 transition duration-300">
                    <p className="text-xs font-bold text-white bg-black/50 px-2 py-1 rounded">
                        MREC: Hire Remote Devs
                    </p>
                    <span className="text-xs font-semibold text-white bg-black/50 px-2 py-0.5 rounded absolute bottom-1 right-1">AD</span>
                </div>
            </a>
        </DismissibleAdWrapper>
    </div>
);

export default MediumRectangleAd;