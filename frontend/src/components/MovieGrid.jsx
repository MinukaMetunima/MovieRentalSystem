import { useNavigate } from 'react-router-dom';

const MovieGrid = ({ title, movies }) => {
    const navigate = useNavigate();

    return (
        <div className="px-4 md:px-12 lg:px-24 mb-12">
            <h2 className="text-2xl font-bold text-gray-100 mb-4 px-2">{title}</h2>
            <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4 px-2">
                {movies.map((movie) => (
                    <div 
                        key={movie.id} 
                        className="flex-none w-48 md:w-56 lg:w-64 relative group cursor-pointer transition-transform duration-300 hover:scale-105 hover:z-10"
                    >
                        <div className="aspect-[2/3] rounded-md overflow-hidden bg-neutral-800">
                            <img 
                                src={movie.posterUrl} 
                                alt={movie.title} 
                                className="w-full h-full object-cover"
                            />
                        </div>
                        
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md p-4 flex flex-col justify-end">
                            <h3 className="font-bold text-white text-lg line-clamp-1">{movie.title}</h3>
                            <div className="flex items-center space-x-2 mt-1 mb-3">
                                <span className="text-green-500 font-bold text-sm">98% Match</span>
                                <span className="border border-gray-400 text-gray-300 px-1 text-xs">{movie.releaseYear}</span>
                            </div>
                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-white font-bold text-lg">${movie.price ? movie.price.toFixed(2) : "3.99"}</span>
                                <button 
                                    onClick={() => navigate('/login')}
                                    disabled={!movie.available}
                                    className={`px-4 py-1.5 rounded font-bold text-sm ${movie.available ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-gray-600 text-gray-400'}`}
                                >
                                    Rent
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MovieGrid;
