import React, { useState } from 'react';
import { Play, ShoppingCart, Film } from 'lucide-react';
import { rentalService } from '../services/api';

const Hero = ({ featuredMovie }) => {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    if (!featuredMovie) return <div className="h-[70vh] bg-neutral-900 animate-pulse"></div>;

    const handleAction = async (actionType) => {
        setLoading(true);
        setMessage(null);
        try {
            if (actionType === 'rent') {
                const res = await rentalService.rentMovie(featuredMovie.id);
                setMessage(res || "Rented successfully!");
                setTimeout(() => setMessage(null), 3000);
            } else if (actionType === 'buy') {
                const res = await rentalService.buyMovie(featuredMovie.id);
                setMessage(res || "Bought successfully!");
                setTimeout(() => setMessage(null), 3000);
            }
        } catch (err) {
            alert(err.response?.data || "Action failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative h-[70vh] md:h-[85vh] w-full">
            <div className="absolute inset-0">
                <img 
                    src={featuredMovie.backgroundUrl || featuredMovie.imageUrl} 
                    alt={featuredMovie.title} 
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/1920x1080?text=No+Background'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent"></div>
            </div>

            <div className="absolute bottom-[20%] left-4 md:left-12 lg:left-24 max-w-2xl">
                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 drop-shadow-2xl">
                    {featuredMovie.title}
                </h1>
                <p className="text-lg md:text-xl text-gray-200 mb-6 line-clamp-3 drop-shadow-md font-medium">
                    {featuredMovie.description}
                </p>
                
                {message && <div className="mb-4 text-green-400 font-bold bg-black/50 inline-block px-4 py-2 rounded border border-green-500/30">{message}</div>}

                <div className="flex flex-wrap items-center gap-4">
                    <button className="flex items-center px-6 md:px-8 py-2 md:py-3 bg-white text-black font-bold rounded hover:bg-neutral-300 transition-colors">
                        <Play fill="currentColor" size={24} className="mr-2" />
                        Play
                    </button>
                    
                    <button 
                        onClick={() => handleAction('rent')}
                        disabled={loading || !featuredMovie.available}
                        className="flex items-center px-6 md:px-8 py-2 md:py-3 bg-neutral-700/80 text-white font-bold rounded hover:bg-neutral-600 transition-colors backdrop-blur-sm disabled:opacity-50 border border-neutral-600"
                    >
                        <Film size={24} className="mr-2" />
                        Rent ${featuredMovie.rentalPrice ? featuredMovie.rentalPrice.toFixed(2) : "3.99"}
                    </button>

                    <button 
                        onClick={() => handleAction('buy')}
                        disabled={loading || !featuredMovie.available}
                        className="flex items-center px-6 md:px-8 py-2 md:py-3 bg-red-600 text-white font-bold rounded hover:bg-red-700 transition-colors disabled:opacity-50 shadow-lg shadow-red-900/30"
                    >
                        <ShoppingCart size={24} className="mr-2" />
                        Buy ${featuredMovie.price ? featuredMovie.price.toFixed(2) : "9.99"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Hero;
