import React, { useState } from 'react';

const MOCK_REVIEWS = [
    {
        id: 1,
        user: 'Aarav Sharma',
        date: '2 Days ago',
        rating: 5,
        comment: 'The spiritual energy at Rumtek is palpable. The chanting session in the morning was a life-changing experience. Highly recommended for anyone seeking peace.',
        avatar: 'https://ui-avatars.com/api/?name=Aarav+Sharma&background=random'
    },
    {
        id: 2,
        user: 'Sarah Jenkins',
        date: '1 Week ago',
        rating: 4,
        comment: 'Beautiful architecture and stunning views of Gangtok. Make sure to carry your ID for entry. The walk up is a bit steep but worth it.',
        avatar: 'https://ui-avatars.com/api/?name=Sarah+Jenkins&background=random'
    },
    {
        id: 3,
        user: 'Tenzing Dorjee',
        date: '2 Weeks ago',
        rating: 5,
        comment: 'My favorite monastery in Sikkim. The new Heritage Lens feature really helped me understand the murals better. Kudos to the team!',
        avatar: 'https://ui-avatars.com/api/?name=Tenzing+Dorjee&background=random'
    }
];

export default function CommunityForum() {
    const [reviews, setReviews] = useState(MOCK_REVIEWS);
    const [newReview, setNewReview] = useState({ name: '', comment: '', rating: 5 });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API delay
        setTimeout(() => {
            const review = {
                id: reviews.length + 1,
                user: newReview.name,
                date: 'Just now',
                rating: Number(newReview.rating),
                comment: newReview.comment,
                avatar: `https://ui-avatars.com/api/?name=${newReview.name}&background=random`
            };
            setReviews([review, ...reviews]);
            setNewReview({ name: '', comment: '', rating: 5 });
            setIsSubmitting(false);
        }, 800);
    };

    return (
        <section className="py-20 bg-white">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="section-title">Community & Reviews</h2>
                    <p className="section-subtitle">Join the conversation and share your spiritual journey</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Review Form */}
                    <div className="lg:col-span-1">
                        <div className="bg-[var(--light)] p-8 rounded-xl shadow-lg sticky top-24">
                            <h3 className="text-xl font-bold text-[var(--primary)] mb-6">Share Your Experience</h3>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Your Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary)] outline-none"
                                        placeholder="Enter your name"
                                        value={newReview.name}
                                        onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Rating</label>
                                    <select
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary)] outline-none"
                                        value={newReview.rating}
                                        onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
                                    >
                                        <option value="5">⭐⭐⭐⭐⭐ (Excellent)</option>
                                        <option value="4">⭐⭐⭐⭐ (Good)</option>
                                        <option value="3">⭐⭐⭐ (Average)</option>
                                        <option value="2">⭐⭐ (Fair)</option>
                                        <option value="1">⭐ (Poor)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Your Review</label>
                                    <textarea
                                        required
                                        rows="4"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary)] outline-none"
                                        placeholder="Share your thoughts..."
                                        value={newReview.comment}
                                        onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-[var(--primary)] text-white py-3 rounded-lg font-bold hover:bg-red-800 transition-colors shadow-md disabled:opacity-70"
                                >
                                    {isSubmitting ? 'Posting...' : 'Post Review'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Reviews List */}
                    <div className="lg:col-span-2 space-y-6">
                        {reviews.map((review) => (
                            <div key={review.id} className="bg-[var(--light)] p-6 rounded-xl shadow-md flex gap-4 animate-fade-in-up">
                                <img
                                    src={review.avatar}
                                    alt={review.user}
                                    className="w-12 h-12 rounded-full shadow-sm"
                                />
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h4 className="font-bold text-lg text-gray-800">{review.user}</h4>
                                            <span className="text-xs text-gray-500">{review.date}</span>
                                        </div>
                                        <div className="flex text-yellow-500 text-sm">
                                            {[...Array(5)].map((_, i) => (
                                                <i key={i} className={`fas fa-star ${i < review.rating ? '' : 'text-gray-300'}`}></i>
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                                    <div className="mt-4 flex gap-4 text-sm text-gray-500">
                                        <button className="hover:text-[var(--primary)] flex items-center gap-1">
                                            <i className="far fa-thumbs-up"></i> Helpful
                                        </button>
                                        <button className="hover:text-[var(--primary)] flex items-center gap-1">
                                            <i className="far fa-comment"></i> Reply
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
