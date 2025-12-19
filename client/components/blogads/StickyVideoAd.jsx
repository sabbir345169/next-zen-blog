import DismissibleAdWrapper from "./DismissibleAdWrapper";
import { Video } from "lucide-react";

const StickyVideoAd = () => (
    <DismissibleAdWrapper 
        slotId="F" 
        defaultSize="w-56 h-36"
        isFixed={true}
        className="fixed bottom-20 right-4 z-50 bg-black rounded-lg shadow-2xl overflow-hidden border-4 border-red-500 hidden md:block"
    >
        <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
            className="absolute inset-0 flex items-center justify-center"
            title="Watch Exclusive Tutorial"
        >
            <div className="absolute inset-0 bg-cover bg-center opacity-80" 
                 style={{ backgroundImage: "url('https://placehold.co/500x300/1a1a1a/e53e3e?text=Video+Ad+Playing...')" }}>
            </div>
            <Video className="w-12 h-12 text-red-500 z-10 animate-pulse bg-black/50 p-2 rounded-full" />
            <p className="absolute bottom-2 text-xs text-white font-extrabold bg-black/70 px-2 py-0.5 rounded z-10">
                SLOT F: Exclusive Video Ad
            </p>
        </a>
    </DismissibleAdWrapper>
);

export default StickyVideoAd;