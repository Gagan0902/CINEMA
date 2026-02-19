import React, { useState, useEffect } from 'react';
import requests from '../services/requests';
import useFetch from '../hooks/useFetch';
import useMyList from '../hooks/useMyList';
import { Play, Info, Plus, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Banner = ({ onPlay, fetchUrl }) => {
    const { data, loading } = useFetch(fetchUrl || requests.fetchTrending);
    const [movie, setMovie] = useState(null);
    const { isInMyList, addToMyList, removeFromMyList } = useMyList();
    const navigate = useNavigate();

    useEffect(() => {
        if (data && data.results) {
            const randomMovie = data.results[Math.floor(Math.random() * data.results.length)];
            setMovie(randomMovie);
        }
    }, [data]);

    const truncate = (str, n) => {
        return str?.length > n ? str.substr(0, n - 1) + "..." : str;
    };

    if (loading) return <div className="h-[50vh] bg-netflix-black animate-pulse"></div>;
    if (!movie) return null;

    const inList = isInMyList(movie);

    const handleListClick = () => {
        if (inList) {
            removeFromMyList(movie);
        } else {
            addToMyList(movie);
        }
    };

    return (
        <header
            className="relative h-[60vh] md:h-[75vh] object-contain text-white"
            style={{
                backgroundSize: "cover",
                backgroundImage: movie?.backdrop_path ? `url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path}")` : 'none',
                backgroundPosition: "center center",
            }}
        >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-netflix-black" />

            <div className="relative pt-[20vh] md:pt-[30vh] px-4 md:px-12 pb-12 w-full">
                <h1 className="text-4xl md:text-6xl font-extrabold pb-2 max-w-2xl drop-shadow-lg">
                    {movie?.title || movie?.name || movie?.original_name}
                </h1>

                <div className="flex space-x-3 my-4">
                    <button
                        onClick={() => onPlay && onPlay(movie)}
                        className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded font-bold hover:bg-opacity-80 transition active:scale-95"
                    >
                        <Play className="fill-black w-5 h-5" /> Play
                    </button>
                    <button
                        onClick={handleListClick}
                        className="flex items-center gap-2 bg-gray-500/70 text-white px-6 py-2 rounded font-bold hover:bg-gray-500/50 transition active:scale-95"
                    >
                        {inList ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                        {inList ? 'In List' : 'My List'}
                    </button>
                    <button
                        onClick={() => navigate(`/movie/${movie.id}`)}
                        className="flex items-center gap-2 bg-gray-500/70 text-white px-6 py-2 rounded font-bold hover:bg-gray-500/50 transition active:scale-95"
                    >
                        <Info className="w-5 h-5" /> More Info
                    </button>
                </div>

                <p className="w-full md:max-w-lg lg:max-w-xl text-sm md:text-lg drop-shadow-md text-gray-200">
                    {truncate(movie?.overview, 150)}
                </p>
            </div>
        </header>
    );
};

export default Banner;
