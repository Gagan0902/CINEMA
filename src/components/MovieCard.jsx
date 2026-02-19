import React from 'react';

const MovieCard = ({ movie, isLargeRow, onClick }) => {
    const base_url = "https://image.tmdb.org/t/p/w500"; // Or w342 / original

    return (
        <div
            onClick={onClick}
            className={`relative flex-none transform transition duration-300 hover:scale-105 cursor-pointer group
                ${isLargeRow ? "w-[160px] md:w-[200px]" : "w-[240px] md:w-[300px]"}
            `}
        >
            <img
                className={`rounded-md object-cover w-full h-full shadow-lg hover:shadow-2xl hover:shadow-red-900/20`}
                src={`${base_url}${isLargeRow ? movie.poster_path : movie.backdrop_path}`}
                alt={movie.name || movie.title}
                loading="lazy"
            />
            <p className="mt-2 text-sm text-gray-300 group-hover:text-white transition-colors truncate w-full text-center px-1">
                {movie.name || movie.title}
            </p>
        </div>
    );
};

export default MovieCard;
