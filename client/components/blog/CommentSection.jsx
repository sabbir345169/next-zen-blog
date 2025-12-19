// CommentSection.jsx (Client Component) - UPDATED

"use client";
import CommentForm from "./CommentForm";
import CommentList from "./CommentList";
import React, { useState } from "react";

// src/components/blog/CommentSection.jsx


/**
 * Manages the state of comments and handles dynamic UI updates.
 */
// ✅ FIX 1: articlePermalink prop-কে permalink-এ পরিবর্তন করা হলো
const CommentSection = ({ initialComments, permalink }) => {
    // 1. All comments in state for persistence and dynamic updates
    const [comments, setComments] = useState(initialComments);

    // 2. Function to update the UI when a new comment is submitted
    const addCommentToUI = (newComment) => {
        // Auto-approved (isApproved: true) soho add kora hochhe 
        setComments(prevComments => [{ ...newComment, isApproved: true }, ...prevComments]);
    };
    
    const currentCommentsCount = comments.length;
    
    // ডিজাইন ১০০% ঠিক রাখা হলো
    return (
        <div className="space-y-8">
            <div className="mt-8">
                {/* Heading change kora holo: 'Comments (3)' format-e */}
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Comments ({currentCommentsCount}) 
                </h3>
                {/* CommentList receives all comments */}
                <CommentList allComments={comments} />
            </div>

            {/* CommentForm receives the state update function */}
            <CommentForm 
                // ✅ FIX 2: articlePermalink এর বদলে permalink prop pass করা হলো
                permalink={permalink} 
                addCommentToUI={addCommentToUI} 
            />
        </div>
    );
};

export default CommentSection;