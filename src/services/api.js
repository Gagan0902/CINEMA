import axios from 'axios';

const instance = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
});

// Interceptor to add API key to every request if needed (or just use params)
instance.interceptors.request.use((config) => {
    config.params = config.params || {};
    config.params.api_key = import.meta.env.VITE_TMDB_KEY;
    return config;
});

export default instance;
