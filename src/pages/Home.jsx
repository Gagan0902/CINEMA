import React, { useState } from 'react';
import Banner from '../components/Banner';
import Row from '../components/Row';
import Modal from '../components/Modal';
import requests from '../services/requests';
import useMyList from '../hooks/useMyList';

const Home = () => {
    const [selectedMovie, setSelectedMovie] = useState(null);
    const { list: myList } = useMyList();

    return (
        <div className="home pb-20 overflow-hidden bg-netflix-black min-h-screen">
            <Banner onPlay={(movie) => setSelectedMovie(movie)} />

            <div className="relative z-10 -mt-10 md:-mt-32 space-y-4 md:space-y-8">
                {myList.length > 0 && (
                    <Row title="My List" customMovies={myList} isLargeRow onMovieClick={setSelectedMovie} />
                )}
                <Row title="Trending Now" fetchUrl={requests.fetchTrending} isLargeRow onMovieClick={setSelectedMovie} />
                <Row title="Top Rated" fetchUrl={requests.fetchTopRated} onMovieClick={setSelectedMovie} />
                <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} onMovieClick={setSelectedMovie} />
                <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} onMovieClick={setSelectedMovie} />
                <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} onMovieClick={setSelectedMovie} />
                <Row title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} onMovieClick={setSelectedMovie} />
                <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} onMovieClick={setSelectedMovie} />
            </div>

            {selectedMovie && (
                <Modal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
            )}
        </div>
    );
};

export default Home;
