import React, { useState } from 'react';
import Banner from '../components/Banner';
import Row from '../components/Row';
import Modal from '../components/Modal';
import requests from '../services/requests';
import useMyList from '../hooks/useMyList';

const MainPage = ({ type }) => {
    const [selectedMovie, setSelectedMovie] = useState(null);
    const { list: myList } = useMyList();

    const renderRows = () => {
        switch (type) {
            case 'tv':
                return (
                    <>
                        <Row title="Trending TV Shows" fetchUrl={requests.fetchTrendingTV} isLargeRow onMovieClick={setSelectedMovie} />
                        <Row title="Top Rated TV" fetchUrl={requests.fetchTopRatedTV} onMovieClick={setSelectedMovie} />
                        <Row title="Action & Adventure" fetchUrl={requests.fetchActionTV} onMovieClick={setSelectedMovie} />
                        <Row title="Comedy TV" fetchUrl={requests.fetchComedyTV} onMovieClick={setSelectedMovie} />
                        <Row title="Drama Series" fetchUrl={requests.fetchDramaTV} onMovieClick={setSelectedMovie} />
                        <Row title="Sci-Fi & Fantasy" fetchUrl={requests.fetchSciFiTV} onMovieClick={setSelectedMovie} />
                        <Row title="Documentaries" fetchUrl={requests.fetchDocumentaryTV} onMovieClick={setSelectedMovie} />
                    </>
                );
            case 'new':
                return (
                    <>
                        <Row title="Trending Movies" fetchUrl={requests.fetchTrending} isLargeRow onMovieClick={setSelectedMovie} />
                        <Row title="Trending TV Shows" fetchUrl={requests.fetchTrendingTV} onMovieClick={setSelectedMovie} />
                        <Row title="Top Rated Movies" fetchUrl={requests.fetchTopRated} onMovieClick={setSelectedMovie} />
                        <Row title="Top Rated TV" fetchUrl={requests.fetchTopRatedTV} onMovieClick={setSelectedMovie} />
                    </>
                );
            case 'list':
                return (
                    <div className='pt-20 px-4 md:px-12'>
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">My List</h2>
                        {myList.length > 0 ? (
                            <Row title="" customMovies={myList} isLargeRow onMovieClick={setSelectedMovie} />
                        ) : (
                            <div className="text-gray-400 text-lg mt-10">Your list is empty. Add shows and movies to watch later.</div>
                        )}
                    </div>
                );
            case 'movie':
            default:
                return (
                    <>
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
                    </>
                );
        }
    };

    return (
        <div className="home pb-20 overflow-hidden bg-netflix-black min-h-screen">
            {type !== 'list' && (
                <Banner
                    onPlay={(movie) => setSelectedMovie(movie)}
                    fetchUrl={type === 'tv' ? requests.fetchTrendingTV : requests.fetchTrending}
                />
            )}

            <div className={`relative z-10 ${type !== 'list' ? '-mt-10 md:-mt-32' : 'mt-4'} space-y-4 md:space-y-8`}>
                {renderRows()}
            </div>

            {selectedMovie && (
                <Modal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
            )}
        </div>
    );
};

export default MainPage;
