import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../services/api';
import { Play, Plus } from 'lucide-react';
import Skeleton from '../components/Skeleton';
import useMyList from '../hooks/useMyList';

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const { isInMyList, addToMyList, removeFromMyList } = useMyList();

    useEffect(() => {
        async function fetchDetails() {
            try {
                setLoading(true);
                const request = await axios.get(`/movie/${id}?language=en-US`);
                setMovie(request.data);
            } catch (error) {
                console.error("Failed to fetch details:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchDetails();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-netflix-black text-white pb-20">
                <Skeleton className="h-[70vh] w-full" />
                <div className="px-4 md:px-12 mt-8 max-w-4xl space-y-4">
                    <Skeleton className="h-10 w-1/2" />
                    <Skeleton className="h-6 w-1/4" />
                    <Skeleton className="h-32 w-full" />
                </div>
            </div>
        );
    }

    if (!movie) return <div className="h-screen bg-netflix-black text-white flex items-center justify-center">Movie not found</div>;

    const inList = isInMyList(movie);
    const handleListClick = () => {
        if (inList) removeFromMyList(movie);
        else addToMyList(movie);
    };

    return (
        <div className="min-h-screen bg-netflix-black text-white pb-20">
            <div
                className="relative h-[70vh] w-full bg-cover bg-center"
                style={{
                    backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie.backdrop_path}")`
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-netflix-black" />

                <div className="absolute bottom-10 left-4 md:left-12 max-w-2xl">
                    <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg mb-4">{movie.title}</h1>

                    <div className="flex items-center space-x-4 mb-6 text-sm md:text-base">
                        <span className="text-green-400 font-bold">{Math.round(movie.vote_average * 10)}% Match</span>
                        <span>{movie.release_date?.substring(0, 4)}</span>
                        <span>{movie.runtime} min</span>
                        <div className="flex space-x-2">
                            {movie.genres?.map(genre => (
                                <span key={genre.id} className="border border-gray-500 px-2 rounded-full text-xs py-0.5">{genre.name}</span>
                            ))}
                        </div>
                    </div>

                    <div className="flex space-x-4 mb-8">
                        <button className="bg-white text-black px-8 py-3 rounded font-bold flex items-center gap-2 hover:bg-opacity-80 transition">
                            <Play className="fill-black" /> Play
                        </button>
                        <button
                            onClick={handleListClick}
                            className="bg-gray-600/80 text-white px-8 py-3 rounded font-bold flex items-center gap-2 hover:bg-gray-600 transition"
                        >
                            <Plus /> {inList ? 'Remove from List' : 'My List'}
                        </button>
                    </div>

                    <p className="text-gray-300 text-lg leading-relaxed drop-shadow-md">{movie.overview}</p>
                </div>
            </div>

            <div className="px-4 md:px-12 mt-8 max-w-4xl">
                <h2 className="text-2xl font-bold mb-4">Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-400">
                    <p><span className="text-gray-500">Tagline:</span> {movie.tagline}</p>
                    <p><span className="text-gray-500">Status:</span> {movie.status}</p>
                    <p><span className="text-gray-500">Original Language:</span> {movie.original_language?.toUpperCase()}</p>
                    <p><span className="text-gray-500">Budget:</span> ${movie.budget?.toLocaleString()}</p>
                    <p><span className="text-gray-500">Revenue:</span> ${movie.revenue?.toLocaleString()}</p>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
