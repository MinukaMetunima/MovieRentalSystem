import React from 'react';
import MovieCard from './MovieCard';

const MovieRow = ({ title, movies }) => {
  if (!movies || movies.length === 0) return null;

  return (
    <div className="mb-8 ml-4 md:ml-12">
      <h2 className="text-xl md:text-2xl font-bold text-[#e5e5e5] mb-4">{title}</h2>
      <div className="flex overflow-x-scroll no-scrollbar gap-4 pr-10 pb-4 py-4">
        {movies.map((movie) => (
          <div key={movie.id} className="min-w-[200px] md:min-w-[240px] lg:min-w-[280px]">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieRow;