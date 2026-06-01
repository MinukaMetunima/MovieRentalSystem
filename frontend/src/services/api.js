import axios from 'axios';

// Create an Axios instance
const api = axios.create({
  baseURL: "http://localhost:8080/api"
});

// Add a request interceptor to attach the JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const movieService = {
  getAllMovies: async () => {
    const response = await api.get('/movies');
    return response.data;
  },
  getMovieById: async (id) => {
    const response = await api.get(`/movies/${id}`);
    return response.data;
  }
};

export const rentalService = {
  rentMovie: async (movieId) => {
    const response = await api.post(`/rentals/rent/${movieId}`);
    return response.data;
  },
  buyMovie: async (movieId) => {
    const response = await api.post(`/rentals/buy/${movieId}`);
    return response.data;
  },
  rentTvSeries: async (tvSeriesId) => {
    const response = await api.post(`/rentals/tv/rent/${tvSeriesId}`);
    return response.data;
  },
  buyTvSeries: async (tvSeriesId) => {
    const response = await api.post(`/rentals/tv/buy/${tvSeriesId}`);
    return response.data;
  },
  getMyRentals: async () => {
    const response = await api.get('/rentals/my');
    return response.data;
  },
  returnMovie: async (rentalId) => {
    const response = await api.post(`/rentals/return/${rentalId}`);
    return response.data;
  },
  checkMovieOwnership: async (movieId) => {
    const response = await api.get(`/rentals/check/movie/${movieId}`);
    return response.data;
  },
  checkTvSeriesOwnership: async (tvSeriesId) => {
    const response = await api.get(`/rentals/check/tv-series/${tvSeriesId}`);
    return response.data;
  }
};

export const tvSeriesService = {
  getAllTvSeries: async () => {
    const response = await api.get('/tv-series');
    return response.data;
  },
  getTvSeriesById: async (id) => {
    const response = await api.get(`/tv-series/${id}`);
    return response.data;
  }
};

export default api;
