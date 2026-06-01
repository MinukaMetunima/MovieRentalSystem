import React, { useState, useEffect } from 'react';
import MovieRow from '../components/MovieRow';
import Hero from '../components/Hero';
import { movieService } from '../services/api';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await movieService.getAllMovies();
        setMovies(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setError("Failed to load movies. Please try again later.");
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  useEffect(() => {
    if (movies.length === 0) return;
    const interval = setInterval(() => {
      setCurrentHeroIndex((prevIndex) => (prevIndex + 1) % Math.min(movies.length, 5));
    }, 5000);
    return () => clearInterval(interval);
  }, [movies]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#141414] flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#141414] flex items-center justify-center">
        <div className="text-white text-xl bg-red-600/20 p-6 rounded-lg border border-red-600">
          {error}
        </div>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="min-h-screen bg-[#141414] flex items-center justify-center text-white text-xl">
        No movies available at the moment.
      </div>
    );
  }

  const heroMovies = movies.slice(0, 5);
  const currentHero = heroMovies[currentHeroIndex] || movies[0];

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-gray-900/10 to-[#141414] overflow-hidden">
      <Hero featuredMovie={currentHero} />
      
      {/* Movie Rows */}
      <main className="relative pl-4 pb-24 lg:space-y-24 lg:pl-16 -mt-24">
          <MovieRow title="All Movies" movies={movies} />
          <MovieRow title="Trending Now" movies={[...movies].sort(() => 0.5 - Math.random())} />
          <MovieRow title="Action & Adventure" movies={movies.filter(m => m.genre === 'Action' || m.genre === 'Adventure')} />
      </main>
    </div>
  );
};

export default Home;
