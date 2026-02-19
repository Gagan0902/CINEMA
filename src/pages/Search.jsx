import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from '../services/api';
import requests from '../services/requests';
import MovieCard from '../components/MovieCard';
import Modal from '../components/Modal';

const Search = () => {
    const location = useLocation();
    const query = new URLSearchParams(location.search).get('q');
    const [movies, setMovies] = useState([]);
    const [selectedMovie, setSelectedMovie] = useState(null);

    useEffect(() => {
        if (query) {
            async function fetchSearch() {
                try {
                    const request = await axios.get(`${requests.searchMovies}&query=${query}`);
                    setMovies(request.data.results);
                } catch (error) {
                    console.error("Search failed:", error);
                }
            }
            fetchSearch();
        }
    }, [query]);

    return (
        <div className="min-h-screen bg-netflix-black text-white pt-24 px-4 md:px-12">
            <h2 className="text-2xl font-bold mb-6">Search Results for "{query}"</h2>

            {movies.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {movies.map(movie => (
                        movie.poster_path && (
                            <MovieCard
                                key={movie.id}
                                movie={movie}
                                isLargeRow={true}
                                onClick={() => setSelectedMovie(movie)}
                            />
                        )
                    ))}
                </div>
            ) : (
                <p className="text-gray-400">No movies found.</p>
            )}

            {selectedMovie && (
                <Modal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
            )}
        </div>
    );
};

export default Search;
