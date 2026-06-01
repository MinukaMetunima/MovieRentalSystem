import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Star } from 'lucide-react';

const ReviewSection = ({ movieId, tvSeriesId }) => {
    const { user } = useContext(AuthContext);
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(true);

    const endpoint = movieId ? `/reviews/movie/${movieId}` : `/reviews/tv-series/${tvSeriesId}`;

    const fetchReviews = async () => {
        try {
            const res = await api.get(endpoint);
            setReviews(res.data);
        } catch (error) {
            console.error('Error fetching reviews:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReviews();
    }, [movieId, tvSeriesId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post(endpoint, { rating, comment });
            setComment('');
            setRating(5);
            fetchReviews();
        } catch (error) {
            alert('Failed to submit review. Please make sure you are logged in.');
        }
    };

    if (loading) return <div className="text-gray-400 text-sm mt-4">Loading reviews...</div>;

    return (
        <div className="mt-6 border-t border-neutral-800 pt-4">
            <h4 className="text-md font-bold text-white mb-4">Reviews</h4>
            
            {user ? (
                <form onSubmit={handleSubmit} className="mb-6 bg-[#141414] border border-neutral-800 p-4 rounded">
                    <div className="flex items-center mb-3">
                        <span className="text-sm text-gray-300 mr-3">Your Rating:</span>
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                type="button"
                                key={star}
                                onClick={() => setRating(star)}
                                className={`p-1 ${star <= rating ? 'text-red-600' : 'text-neutral-600'}`}
                            >
                                <Star size={20} fill={star <= rating ? "currentColor" : "none"} />
                            </button>
                        ))}
                    </div>
                    <textarea
                        className="w-full bg-[#333] border border-transparent rounded p-3 text-sm text-white focus:outline-none focus:border-neutral-500 mb-3 resize-none transition-colors"
                        placeholder="Write your review here..."
                        rows="3"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        required
                    />
                    <button type="submit" className="bg-white hover:bg-gray-200 text-black text-sm font-bold px-4 py-2 rounded transition-colors">
                        Submit Review
                    </button>
                </form>
            ) : (
                <p className="text-sm text-gray-400 mb-6 bg-[#181818] p-3 rounded border border-neutral-800">Please log in to leave a review.</p>
            )}

            <div className="space-y-4">
                {reviews.length === 0 ? (
                    <p className="text-sm text-gray-500">No reviews yet. Be the first to review!</p>
                ) : (
                    reviews.map((review) => (
                        <div key={review.id} className="bg-[#181818] p-4 rounded border border-neutral-800">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-bold text-gray-300 text-sm">{review.userName}</span>
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={14} className={i < review.rating ? 'text-red-600' : 'text-neutral-600'} fill={i < review.rating ? "currentColor" : "none"} />
                                    ))}
                                </div>
                            </div>
                            <p className="text-sm text-gray-300">{review.comment}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ReviewSection;
