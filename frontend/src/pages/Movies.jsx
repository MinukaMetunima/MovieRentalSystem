import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { movieService } from '../services/api';
import { Star, Tag, Calendar, Film, Info } from 'lucide-react';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await movieService.getAllMovies();
        setMovies(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load movies.");
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const genres = ['All', ...new Set(movies.map(m => m.genre))];
  const filteredMovies = filter === 'All' ? movies : movies.filter(m => m.genre === filter);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#141414] flex items-center justify-center pt-20">
        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#141414] pt-20">
      {/* Hero Banner */}
      {movies.length > 0 && (
        <div className="relative h-[50vh] w-full mb-8">
          <div className="absolute inset-0">
            <img
              src={movies[0].backgroundUrl || movies[0].imageUrl}
              alt={movies[0].title}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = `https://placehold.co/1920x1080/1a1a1a/e50914?text=${encodeURIComponent(movies[0].title)}`; }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent"></div>
          </div>
          <div className="relative h-full flex items-end pb-16">
            <div className="px-4 md:px-12 lg:px-24">
              <div className="flex items-center gap-2 mb-3">
                <Film size={24} className="text-red-600" />
                <span className="text-red-600 font-bold text-sm uppercase tracking-wider">Movies</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-3 drop-shadow-lg">{movies[0].title}</h1>
              <p className="text-gray-300 text-lg max-w-2xl line-clamp-2">{movies[0].description}</p>
            </div>
          </div>
        </div>
      )}

      <div className="px-4 md:px-12 lg:px-24 pb-16">
        {/* Genre Filter Bar */}
        <div className="flex items-center gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {genres.map(genre => (
            <button
              key={genre}
              onClick={() => setFilter(genre)}
              className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                filter === genre
                  ? 'bg-red-600 text-white'
                  : 'bg-[#2a2a2a] text-gray-300 hover:bg-[#3a3a3a]'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {error && (
          <div className="text-center text-red-500 py-10 text-lg">{error}</div>
        )}

        {/* Movies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {filteredMovies.map(movie => {
            const randomRating = (Math.random() * (5 - 4) + 4).toFixed(1);
            return (
              <Link to={`/movie/${movie.id}`} key={movie.id} className="group block">
                <div className="bg-[#181818] rounded-lg overflow-hidden shadow-2xl border border-neutral-800 transition-transform duration-300 hover:scale-105 hover:z-10 relative">
                  <div className="relative aspect-[2/3] overflow-hidden bg-black">
                    <img
                      src={movie.imageUrl || `https://placehold.co/400x600/1a1a1a/e50914?text=${encodeURIComponent(movie.title)}`}
                      alt={movie.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                      onError={(e) => { e.target.src = `https://placehold.co/400x600/1a1a1a/e50914?text=${encodeURIComponent(movie.title)}`; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

                    {/* Rating */}
                    <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md border border-neutral-800 text-red-600 text-xs font-bold px-2 py-1 rounded flex items-center z-10">
                      <Star size={12} fill="currentColor" className="mr-1" /> {randomRating}
                    </div>




                    {/* Title Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                      <h3 className="text-lg font-bold text-white drop-shadow-md line-clamp-1">{movie.title}</h3>
                      <div className="flex items-center gap-2 text-xs text-gray-300 font-medium mt-1">
                        <span className="bg-black/60 px-2 py-0.5 rounded border border-neutral-600/50 flex items-center"><Tag size={10} className="mr-1" />{movie.genre}</span>
                        <span className="bg-black/60 px-2 py-0.5 rounded border border-neutral-600/50 flex items-center"><Calendar size={10} className="mr-1" />{movie.releaseYear}</span>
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

                  <div className="p-4">
                    <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed mb-3">{movie.description}</p>
                    <div className="flex justify-between text-sm border-t border-neutral-800 pt-3">
                      <span className="text-gray-300 font-bold">Rent: ${movie.rentalPrice?.toFixed(2)}</span>
                      <span className="text-white font-bold">Buy: ${movie.price?.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {filteredMovies.length === 0 && !error && (
          <div className="text-center text-gray-500 py-20 text-lg">No movies found in this category.</div>
        )}
      </div>
    </div>
  );
};

export default Movies;
