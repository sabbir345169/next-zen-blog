"use client";
import React, { useState } from "react";
import { Clock, User } from "lucide-react";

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
                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center text-red-600 dark:text-red-300">
                    <User className="w-5 h-5" />
                </div>
            </div>

            {/* Comment Content */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between flex-wrap">
                    {/* ✅ FIX 1: Commenter's name is displayed here */}
                    <p className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                        {name}
                    </p>
                    <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mt-1 md:mt-0">
                        <Clock className="w-4 h-4" />
                        <time dateTime={postedAt}>
                            {formatCommentDate(postedAt)}
                        </time>
                    </div>
                </div>

                <p className="mt-2 text-gray-700 dark:text-gray-300 leading-relaxed break-words">
                    {comment.comment}
                </p>
            </div>
        </div>
    );
};

/**
 * Main component to display a list of comments with "See More" functionality.
 * @param {Array<object>} allComments - Array of all comments (approved and unapproved) from the state.
 */
const CommentList = ({ allComments = [] }) => {
    // ✅ FIX 2: State to manage the number of visible comments, initially 3
    const initialLoadCount = 3;
    const loadStep = 5; // Next load-e aro 5-ta comment dekhabe
    const [visibleCount, setVisibleCount] = useState(initialLoadCount);
    
    // Sorting comments by newest first
    const sortedComments = [...allComments].sort((a, b) => {
        const postedAtA = a.postedAt || a.postedAt?.$date?.$numberLong || 0;
        const postedAtB = b.postedAt || b.postedAt?.$date?.$numberLong || 0;

        const dateA = new Date(postedAtA);
        const dateB = new Date(postedAtB);
        
        return dateB - dateA; // Newest first
    });
    
    const totalComments = sortedComments.length;
    // ✅ FIX 3: Filter the list based on visibleCount
    const commentsToShow = sortedComments.slice(0, visibleCount);

    // ✅ FIX 4: Load more function
    const handleLoadMore = () => {
        // Next load-e loadStep porimane barano hobe, kintu totalComments-er beshi hobe na
        setVisibleCount(prevCount => Math.min(prevCount + loadStep, totalComments));
    };
    
    // Check if there are more comments to load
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
                        See {Math.min(loadStep, commentsRemaining)} more comment{Math.min(loadStep, commentsRemaining) > 1 ? 's' : ''} (Total {commentsRemaining} remaining)
                    </button>
                </div>
            )}
        </div>
    );
};

export default CommentList;