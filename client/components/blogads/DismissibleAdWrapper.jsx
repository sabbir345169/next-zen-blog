"use client";
import React, { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";

/**
 * A reusable wrapper component to manage the dismissal state of an ad slot.
 * When dismissed, it returns null for ALL ads, allowing surrounding content to flow into the empty space.
 */
const DismissibleAdWrapper = ({ 
    slotId, 
    children, 
    defaultSize, 
    className = '', 
    isFixed = false,
    placeholderText = `[🚫 Ad Slot {ID} Dismissed - Content Displayed Here ]` 
}) => {
    const storageKey = `adDismissed-${slotId}`;
    const [isDismissed, setIsDismissed] = useState(() => {
        if (typeof window !== 'undefined') {
            // Get the initial state from localStorage only once
            return localStorage.getItem(storageKey) === 'true';
        }
        return false;
    });
    
    // For interstitial ads, a separate visibility state might be needed, 
    // but the wrapper focuses on the core dismissal logic.

    const handleDismiss = useCallback(() => {
        setIsDismissed(true);
        if (typeof window !== 'undefined') {
            localStorage.setItem(storageKey, 'true');
            // Notify user for better UX
            console.log(`Ad slot ${slotId} dismissed and hidden. Now content fills the space.`);
        }
    }, [storageKey]);

    if (isDismissed) {
        // IMPORTANT: Returns null for all dismissed ads to remove the element completely
        // This allows the surrounding content (like paragraphs or suggested posts) to flow into the space.
        return null; 
    }
    
    // Position class for relative positioning of the dismiss button
    const positionClass = isFixed ? '' : 'relative'; 

    return (
        // Added a key for better React rendering stability if this wrapper moves
        <div key={`ad-${slotId}`} className={`${positionClass} ${defaultSize} ${className} transition-all duration-300`}>
            {/* Dismiss Button - Highlighting the cross button clearly */}
            <button 
                onClick={handleDismiss} 
                className="absolute top-1 right-1 p-1 bg-black/50 hover:bg-red-600/90 text-white rounded-full z-10 transition duration-200 shadow-lg"
                aria-label={`Dismiss Ad Slot ${slotId}`}
                title="Click to dismiss this ad"
            >
                <X className="w-4 h-4" />
            </button>
            {children}
        </div>
    );
};

export default DismissibleAdWrapper;