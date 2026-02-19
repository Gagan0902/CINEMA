const requests = {
    fetchTrending: `/trending/movie/week?language=en-US`,
    fetchTopRated: `/movie/top_rated?language=en-US`,
    fetchActionMovies: `/discover/movie?with_genres=28`,
    fetchComedyMovies: `/discover/movie?with_genres=35`,
    fetchHorrorMovies: `/discover/movie?with_genres=27`,
    fetchRomanceMovies: `/discover/movie?with_genres=10749`,
    fetchDocumentaries: `/discover/movie?with_genres=99`,
    searchMovies: `/search/movie?language=en-US&include_adult=false`,
    fetchTrendingTV: `/trending/tv/week?language=en-US`,
    fetchTopRatedTV: `/tv/top_rated?language=en-US`,
    fetchActionTV: `/discover/tv?with_genres=10759`,
    fetchComedyTV: `/discover/tv?with_genres=35`,
    fetchDramaTV: `/discover/tv?with_genres=18`,
    fetchSciFiTV: `/discover/tv?with_genres=10765`,
    fetchMysteryTV: `/discover/tv?with_genres=9648`,
    fetchDocumentaryTV: `/discover/tv?with_genres=99`,
};

export default requests;
