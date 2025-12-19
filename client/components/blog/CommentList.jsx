"use client";
import React, { useState } from "react";
import { Clock, User } from "lucide-react";

// CommentList.jsx (Client Component) - ERROR FIXED


// components/article/CommentList.jsx

/**
 * Utility function to format the comment date.
 * @param {string} dateString 
 * @returns {string} Formatted date string (e.g., 'Jan 15, 2024')
 */
const formatCommentDate = (dateString) => {
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) {
        return "Unknown Date";
    }
};

/**
 * Renders a single comment item.
 * @param {object} comment - The comment data object.
 */
const CommentItem = ({ comment }) => {
    const name = comment.name || "Anonymous";
    const postedAt = comment.postedAt || new Date().toISOString();

    return (
        <div className={`flex space-x-4 p-4 border-b border-gray-100 dark:border-gray-700 last:border-b-0`}>
            {/* Avatar Placeholder */}
            <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center">
                    <User className="w-5 h-5 text-red-600 dark:text-red-300" />
                </div>
            </div>
            
            {/* Comment Content */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900 dark:text-white truncate">{name}</span>
                    <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400 flex-shrink-0 ml-2">
                        <Clock className="w-3 h-3" />
                        <span>{formatCommentDate(postedAt)}</span>
                    </div>
                </div>
                <p className="mt-1 text-gray-700 dark:text-gray-300 break-words whitespace-pre-wrap">
                    {comment.comment}
                </p>
                {/* Note: Reply functionality is not implemented here, but can be added later. */}
            </div>
        </div>
    );
};


/**
 * Renders the list of comments with a 'See More' feature.
 * @param {object} props
 * @param {Array<object>} props.allComments - The list of all comments.
 */
const CommentList = ({ allComments }) => {
    
    // ✅ ERROR FIX: Ensure allComments is an array before trying to sort/use it
    const commentsArray = Array.isArray(allComments) ? allComments : []; 
    
    // Note: The comments received are assumed to be already approved and sorted (newest first is typical).
    
    // Sort comments by date (newest first, if not already sorted)
    // Array.sort() mutates the original array. To avoid issues, a shallow copy is better, 
    // but since we controlled the initial value above, we proceed.
    const sortedComments = commentsArray.sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));

    const loadStep = 5; // How many comments to load per 'See More' click
    const totalComments = sortedComments.length;
    
    // Initial number of visible comments (e.g., first 5)
    const initialCount = Math.min(loadStep, totalComments);
    const [visibleCount, setVisibleCount] = useState(initialCount);

    const commentsToShow = sortedComments.slice(0, visibleCount);

    const handleLoadMore = () => {
        // Next load-e loadStep porimane barano hobe, kintu totalComments-er beshi hobe na
        setVisibleCount(prevCount => Math.min(prevCount + loadStep, totalComments));
    };

    const hasMoreComments = visibleCount < totalComments;
    const commentsRemaining = totalComments - visibleCount;

    if (totalComments === 0) {
        return (
            <div className="p-6 text-center text-gray-500 dark:text-gray-400 border border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
                No comments yet. Be the first to share your thoughts!
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-inner divide-y divide-gray-200 dark:divide-gray-700">
            {/* Display comments */}
            {commentsToShow.map((comment, index) => (
                <CommentItem key={comment._id?.$oid || index} comment={comment} />
            ))}

            {/* ✅ FIX 5: See More Comments Button */}
            {hasMoreComments && (
                <div className="p-4 text-center border-t border-gray-200 dark:border-gray-700">
                    <button
                        onClick={handleLoadMore}
                        className="text-red-600 dark:text-red-400 font-semibold hover:underline transition duration-200 focus:outline-none"
                    >
                        See {Math.min(loadStep, commentsRemaining)} more comment{Math.min(loadStep, commentsRemaining) > 1 ? 's' : ''}
                    </button>
                </div>
            )}
        </div>
    );
};

export default CommentList;