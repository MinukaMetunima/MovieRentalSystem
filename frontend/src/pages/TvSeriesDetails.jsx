import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tvSeriesService, rentalService } from '../services/api';
import { useCart } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import ReviewSection from '../components/ReviewSection';
import { ShoppingCart, Tv, CheckCircle, ArrowLeft } from 'lucide-react';

const TvSeriesDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cartItems } = useCart();
  const { user } = useContext(AuthContext);
  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [ownership, setOwnership] = useState({ bought: false, rented: false });

  useEffect(() => {
    const fetchShow = async () => {
      try {
        const data = await tvSeriesService.getTvSeriesById(id);
        setShow(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load TV series details.");
      } finally {
        setLoading(false);
      }
    };
    fetchShow();
  }, [id]);

  useEffect(() => {
    const checkOwnership = async () => {
      if (!user) return;
      try {
        const data = await rentalService.checkTvSeriesOwnership(id);
        setOwnership(data);
      } catch (err) {
        // Not logged in or error
      }
    };
    checkOwnership();
  }, [id, user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#141414] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !show) {
    return (
      <div className="min-h-screen bg-[#141414] flex items-center justify-center text-white text-xl">
        {error || "TV Series not found"}
      </div>
    );
  }

  const cartMovie = { id: `tv-${show.id}`, title: show.title, imageUrl: show.imageUrl, genre: show.genre, releaseYear: show.releaseYear, price: show.price, rentalPrice: show.rentalPrice };
  const inCartRent = cartItems.some(item => item.movie.id === `tv-${show.id}` && item.type === 'RENT');
  const inCartBuy = cartItems.some(item => item.movie.id === `tv-${show.id}` && item.type === 'BUY');

  const rentDisabled = inCartRent || ownership.rented || ownership.bought;
  const buyDisabled = inCartBuy || ownership.bought;

  const getRentLabel = () => {
    if (ownership.bought) return '✓ You Own This';
    if (ownership.rented) return '✓ Already Rented';
    if (inCartRent) return 'In Cart (Rent)';
    return `Rent $${show.rentalPrice}`;
  };

  const getBuyLabel = () => {
    if (ownership.bought) return '✓ Already Owned';
    if (inCartBuy) return 'In Cart (Buy)';
    return `Buy $${show.price}`;
  };

  return (
    <div className="min-h-screen bg-[#141414]">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-20 left-4 md:left-12 z-40 bg-black/60 hover:bg-black/90 backdrop-blur-sm text-white p-2.5 rounded-full border border-neutral-700 transition-all hover:scale-110"
      >
        <ArrowLeft size={20} />
      </button>

      {/* Hero */}
      <div className="relative h-[70vh] w-full">
        <div className="absolute inset-0">
          <img
            src={show.backgroundUrl || show.imageUrl || `https://placehold.co/1920x1080/1a1a1a/e50914?text=${encodeURIComponent(show.title)}`}
            alt={show.title}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.src = `https://placehold.co/1920x1080/1a1a1a/e50914?text=${encodeURIComponent(show.title)}`; }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent"></div>
        </div>

        <div className="relative h-full flex items-center">
          <div className="px-4 md:px-12 lg:px-24 w-full md:w-2/3 mt-20">
            <div className="flex items-center gap-2 mb-3">
              <Tv size={20} className="text-red-600" />
              <span className="text-red-600 font-bold text-sm uppercase tracking-wider">TV Series</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg">{show.title}</h1>

            <div className="flex items-center space-x-4 text-sm md:text-base text-gray-300 font-medium mb-6">
              <span className="text-green-500 font-bold">98% Match</span>
              <span>{show.releaseYear}</span>
              <span className="border border-gray-600 px-1 text-xs">HD</span>
              <span>{show.genre}</span>
              <span className="bg-red-600/20 text-red-400 border border-red-600/50 px-2 py-0.5 rounded text-xs font-bold">{show.seasons} Season{show.seasons > 1 ? 's' : ''}</span>
              {ownership.bought && (
                <span className="bg-green-500/20 text-green-400 border border-green-500/50 px-2 py-0.5 rounded text-xs font-bold flex items-center gap-1">
                  <CheckCircle size={12} /> Owned
                </span>
              )}
            </div>

            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-3xl drop-shadow-md leading-relaxed">
              {show.description || "Experience the thrill of this amazing series on NetRental."}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => addToCart(cartMovie, 'RENT')}
                disabled={rentDisabled}
                className={`flex items-center space-x-2 px-8 py-3 rounded font-bold text-lg transition-all
                  ${rentDisabled ? 'bg-gray-600 text-gray-300 cursor-not-allowed' : 'bg-white text-black hover:bg-gray-200'}`}
              >
                {ownership.bought || ownership.rented ? <CheckCircle size={24} /> : <ShoppingCart size={24} />}
                <span>{getRentLabel()}</span>
              </button>

              <button
                onClick={() => addToCart(cartMovie, 'BUY')}
                disabled={buyDisabled}
                className={`flex items-center space-x-2 px-8 py-3 rounded font-bold text-lg transition-all
                  ${buyDisabled 
                    ? (ownership.bought ? 'bg-green-600/20 text-green-400 border border-green-600/50 cursor-not-allowed' : 'bg-gray-600 text-gray-300 cursor-not-allowed')
                    : 'bg-gray-500/70 text-white hover:bg-gray-500/90'}`}
              >
                {ownership.bought ? <CheckCircle size={24} /> : <ShoppingCart size={24} />}
                <span>{getBuyLabel()}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="px-4 md:px-12 lg:px-24 pb-16 -mt-8">
        <ReviewSection tvSeriesId={id} />
      </div>
    </div>
  );
};

export default TvSeriesDetails;
