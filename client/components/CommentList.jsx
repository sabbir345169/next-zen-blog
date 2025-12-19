import React from "react";
import { Clock, MessageSquare, User } from "lucide-react";

// components/CommentList.jsx

/**
 * একটি ব্লগ পোস্টের জন্য মন্তব্যের তালিকা দেখায়।
 * @param {Object} props
 * @param {Array<Object>} props.comments - ব্লগ পোস্টের মন্তব্যের অ্যারে।
 * @param {boolean} props.hasPostedNewComment - নতুন কমেন্ট পোস্ট হয়েছে কি না তার স্টেট।
 */
const CommentList = ({ comments = [], hasPostedNewComment }) => {
    
    // কমেন্টগুলোকে সময় অনুসারে সাজানো (সর্বশেষ কমেন্ট প্রথমে)
    const sortedComments = [...comments].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // যদি hasPostedNewComment True হয়, তবে ইউজারকে একটি মেসেজ দেখানো যেতে পারে (যদি কমেন্ট মডারেশন-এর প্রয়োজন হয়)
    
    const formatCommentDate = (dateString) => {
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('bn-BD', { year: 'numeric', month: 'short', day: 'numeric' }) + 
                   " at " + 
                   date.toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' });
        } catch (e) {
            return "Invalid Date";
        }
    };

    return (
        <section className="mt-12">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2">
                <MessageSquare className='w-7 h-7 text-red-500' />
                <span>Comments ({sortedComments.length})</span>
            </h3>

            {sortedComments.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700">
                    এখনও কোনো মন্তব্য নেই। আপনিই প্রথম মন্তব্যকারী হন!
                </p>
            ) : (
                <div className="space-y-6">
                    {sortedComments.map((comment, index) => (
                        <div 
                            key={index} 
                            className="p-5 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 transition duration-300 hover:shadow-lg"
                        >
                            <div className="flex justify-between items-start mb-2">
                                <span className="flex items-center space-x-2 font-semibold text-gray-900 dark:text-white">
                                    <User className="w-5 h-5 text-red-500" />
                                    <span>{comment.user || 'Anonymous'}</span>
                                </span>
                                <span className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                                    <Clock className="w-4 h-4" />
                                    <span>{formatCommentDate(comment.date)}</span>
                                </span>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 mt-2 whitespace-pre-line">
                                {comment.content}
                            </p>
                            {/* কমেন্টের রিপ্লাই বা অন্যান্য ইন্টারঅ্যাকশন এখানে যুক্ত করা যেতে পারে */}
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
};

export default CommentList;