import React, { useState, useEffect } from 'react';
import { X, Play, Plus, Check } from 'lucide-react';
import axios from '../services/api';
import useMyList from '../hooks/useMyList';

const Modal = ({ movie, onClose }) => {
    const [trailerUrl, setTrailerUrl] = useState("");
    const [genres, setGenres] = useState([]);
    const { isInMyList, addToMyList, removeFromMyList } = useMyList();

    useEffect(() => {
        if (movie) {
            async function fetchMovieData() {
                try {
                    const videoRequest = await axios.get(`/movie/${movie.id}/videos?language=en-US`);
                    const videos = videoRequest.data.results;
                    const trailer = videos.find(v => v.type === "Trailer" && v.site === "YouTube") || videos.find(v => v.site === "YouTube");
                    setTrailerUrl(trailer?.key);

                    if (!movie.genres) {
                        const detailRequest = await axios.get(`/movie/${movie.id}?language=en-US`);
                        setGenres(detailRequest.data.genres);
                    } else {
                        setGenres(movie.genres);
                    }

                } catch (error) {
                    console.error("Error fetching movie data:", error);
                }
            }
            fetchMovieData();
        }
    }, [movie]);

    if (!movie) return null;

    const inList = isInMyList(movie);
    const handleListClick = () => {
        if (inList) removeFromMyList(movie);
        else addToMyList(movie);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in" onClick={onClose}>
            <div
                className="bg-[#181818] rounded-md overflow-hidden max-w-4xl w-full text-white shadow-2xl relative animate-slide-up"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="relative h-[400px]">
                    {trailerUrl ? (
                        <iframe
                            className="w-full h-full object-cover"
                            src={`https://www.youtube.com/embed/${trailerUrl}?autoplay=1&controls=0&rel=0`}
                            title="YouTube video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    ) : (
                        <img
                            src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path || movie.poster_path}`}
                            alt={movie.title}
                            className="w-full h-full object-cover opacity-60"
                        />
                    )}

                    {!trailerUrl && <div className="absolute inset-0 bg-gradient-to-t from-[#181818] to-transparent" />}

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-black/50 p-2 rounded-full hover:bg-white hover:text-black transition z-10"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div className="absolute bottom-10 left-10 z-10">
                        <h2 className="text-4xl font-bold mb-4 drop-shadow-md">{movie.title || movie.name}</h2>
                        <div className="flex gap-4">
                            <button className="flex items-center gap-2 bg-white text-black px-8 py-2 rounded font-bold hover:bg-opacity-80 transition">
                                <Play className="w-5 h-5 fill-black" /> Play
                            </button>
                            <button
                                onClick={handleListClick}
                                className="flex items-center gap-2 bg-gray-600/80 text-white px-8 py-2 rounded font-bold hover:bg-gray-600 transition"
                            >
                                {inList ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                {inList ? 'In List' : 'My List'}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="col-span-2">
                        <div className="flex items-center gap-4 text-sm font-bold mb-4">
                            <span className="text-green-400">{movie.vote_average ? `${Math.round(movie.vote_average * 10)}% Match` : ''}</span>
                            <span className="text-gray-400">{movie.release_date?.substring(0, 4) || movie.first_air_date?.substring(0, 4)}</span>
                            <span className="border border-gray-500 px-1 text-xs text-gray-400 rounded">HD</span>
                        </div>
                        <p className="text-gray-300 leading-relaxed text-lg">{movie.overview}</p>
                    </div>
                    <div className="text-gray-400 text-sm space-y-2">
                        <p><span className="text-gray-600">Genres:</span> {genres.map(g => g.name).join(', ') || 'N/A'}</p>
                        <p><span className="text-gray-600">Original Language:</span> {movie.original_language?.toUpperCase()}</p>
                        <p><span className="text-gray-600">Vote Count:</span> {movie.vote_count}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modal;
