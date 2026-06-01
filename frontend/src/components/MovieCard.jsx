import React from 'react';
import { Calendar, Tag, Star, ShoppingCart, Film, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
    // Generate a random rating between 4 and 5 for visual appeal since backend doesn't aggregate ratings yet
    const randomRating = (Math.random() * (5 - 4) + 4).toFixed(1);

    return (
        <Link to={`/movie/${movie.id}`} className="block h-full group">
            <div className="bg-[#181818] rounded overflow-hidden shadow-2xl border border-neutral-800 flex flex-col relative transition-transform duration-300 hover:scale-105 hover:z-10 h-full">
                <div className="relative aspect-[2/3] overflow-hidden bg-black">
                    {movie.imageUrl ? (
                        <img 
                            src={movie.imageUrl} 
                            alt={movie.title} 
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                            onError={(e) => { e.target.src = `https://placehold.co/400x600/1a1a1a/e50914?text=${encodeURIComponent(movie.title)}`; }}
                        />
                    ) : (
                        <img 
                            src={`https://placehold.co/400x600/1a1a1a/e50914?text=${encodeURIComponent(movie.title)}`}
                            alt={movie.title} 
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                    )}
                    
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>




                    {/* Rating Badge */}
                    <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md border border-neutral-800 text-red-600 text-xs font-bold px-2 py-1 rounded flex items-center z-10 shadow-lg">
                        <Star size={12} fill="currentColor" className="mr-1" /> {randomRating}
                    </div>

                    {/* Info Overlay that appears on hover on larger screens */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 z-10">
                        <h3 className="text-xl font-bold text-white mb-1 shadow-black drop-shadow-md line-clamp-1" title={movie.title}>{movie.title}</h3>
                        <div className="flex items-center space-x-3 text-xs text-gray-300 mb-2 font-medium drop-shadow-md">
                            <span className="flex items-center bg-black/60 px-2 py-0.5 rounded border border-neutral-600/50"><Tag size={12} className="mr-1" /> {movie.genre}</span>
                            <span className="flex items-center bg-black/60 px-2 py-0.5 rounded border border-neutral-600/50"><Calendar size={12} className="mr-1" /> {movie.releaseYear}</span>
                        </div>
                    </div>
                    
                    {/* View Details Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 bg-black/30">
                        <div className="bg-red-600 text-white px-4 py-2 rounded-full font-bold flex items-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <Info size={18} className="mr-2" />
                            View Details
                        </div>
                    </div>
                </div>
                
                <div className="p-4 flex flex-col flex-grow bg-[#181818] relative z-20">
                    <p className="text-sm text-gray-400 mb-4 line-clamp-3 flex-grow leading-relaxed">
                        {movie.description || "No description available."}
                    </p>
                    
                    <div className="flex flex-col space-y-2 mt-auto pt-4 border-t border-neutral-800">
                        <div className="flex items-center justify-between">
                            <div className="text-sm font-bold text-gray-300">
                                Rent: ${movie.rentalPrice ? movie.rentalPrice.toFixed(2) : "3.99"}
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="text-sm font-bold text-white">
                                Buy: ${movie.price ? movie.price.toFixed(2) : "9.99"}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default MovieCard;
