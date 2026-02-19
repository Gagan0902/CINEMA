import React, { useRef, useState, useEffect } from 'react';
import useFetch from '../hooks/useFetch';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';
import Skeleton from './Skeleton';

const Row = ({ title, fetchUrl, isLargeRow = false, onMovieClick, customMovies }) => {
    const { data, loading } = useFetch(fetchUrl);
    const rowRef = useRef(null);
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        if (customMovies) {
            setMovies(customMovies);
        } else if (data?.results) {
            setMovies(data.results);
        }
    }, [data, customMovies]);

    const scroll = (direction) => {
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
            rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    if (loading && !customMovies) {
        return (
            <div className="row text-white my-8 group/row relative z-20">
                <h2 className="text-xl md:text-2xl font-bold ml-4 md:ml-12 mb-4 w-fit">{title}</h2>
                <div className="flex items-center space-x-4 overflow-x-hidden px-4 md:px-12 pb-4 no-scrollbar">
                    {[...Array(6)].map((_, i) => (
                        <Skeleton
                            key={i}
                            className={`flex-none ${isLargeRow ? "w-[160px] md:w-[200px] h-[240px] md:h-[300px]" : "w-[240px] md:w-[300px] h-[135px] md:h-[168px]"}`}
                        />
                    ))}
                </div>
            </div>
        );
    }

    if (movies.length === 0 && !fetchUrl && !customMovies) return null;
    if (customMovies && movies.length === 0) return null;

    return (
        <div className="row text-white my-8 group/row relative z-20">
            <h2 className="text-xl md:text-2xl font-bold ml-4 md:ml-12 mb-4 cursor-pointer hover:text-gray-300 transition-colors w-fit">{title}</h2>

            <div className="relative group">
                <ChevronLeft
                    className="absolute top-0 bottom-0 left-2 z-40 m-auto w-9 h-9 cursor-pointer opacity-0 group-hover/row:opacity-100 hover:scale-125 transition duration-300 bg-black/50 rounded-full p-1"
                    onClick={() => scroll('left')}
                />

                <div
                    ref={rowRef}
                    className="flex items-center space-x-4 overflow-x-scroll scrollbar-hide px-4 md:px-12 pb-4 scroll-smooth no-scrollbar"
                >
                    {movies.map((movie) => (
                        ((isLargeRow && movie.poster_path) ||
                            (!isLargeRow && movie.backdrop_path)) && (
                            <MovieCard
                                key={movie.id}
                                movie={movie}
                                isLargeRow={isLargeRow}
                                onClick={() => onMovieClick && onMovieClick(movie)}
                            />
                        )
                    ))}
                </div>

                <ChevronRight
                    className="absolute top-0 bottom-0 right-2 z-40 m-auto w-9 h-9 cursor-pointer opacity-0 group-hover/row:opacity-100 hover:scale-125 transition duration-300 bg-black/50 rounded-full p-1"
                    onClick={() => scroll('right')}
                />
            </div>
        </div>
    );
};

export default Row;
