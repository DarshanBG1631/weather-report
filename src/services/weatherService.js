import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = import.meta.env.VITE_WEATHER_API_BASE_URL;

const api = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
});

export const getCurrentWeather = async (city) => {
    try {
        const response = await api.get('/current.json', {
            params: {
                key: API_KEY,
                q: city,
                aqi: 'yes',
            },
        });
        return response.data;
    } catch (error) {
        if (error.response) {
            if (error.response.status === 400) {
                throw new Error('City not found. Please check the city name.');
            }
            if (error.response.status === 401) {
                throw new Error('Invalid API key.');
            }
            throw new Error(error.response.data.error?.message || 'Failed to fetch weather data.');
        }
        if (error.code === 'ECONNABORTED') {
            throw new Error('Request timeout. Please try again.');
        }
        throw new Error('Network error. Please check your internet connection.');
    }
};

export const getForecast = async (city, days = 3) => {
    try {
        const response = await api.get('/forecast.json', {
            params: {
                key: API_KEY,
                q: city,
                days: Math.min(days, 7),
                aqi: 'yes',
                alerts: 'yes',
            },
        });
        return response.data;
    } catch (error) {
        if (error.response) {
            if (error.response.status === 400) {
                throw new Error('City not found. Please check the city name.');
            }
            throw new Error(error.response.data.error?.message || 'Failed to fetch forecast data.');
        }
        throw new Error('Network error. Please check your internet connection.');
    }
};

export const getWeatherHistory = async (city, date) => {
    try {
        const response = await api.get('/history.json', {
            params: {
                key: API_KEY,
                q: city,
                dt: date,
            },
        });
        return response.data;
    } catch (error) {
        if (error.response) {
            if (error.response.status === 400) {
                throw new Error('City not found or invalid date. Please check the inputs.');
            }
            if (error.response.status === 403) {
                throw new Error('Historical data is not available for this date. WeatherAPI Free tier does not support historical data.');
            }
            throw new Error(error.response.data.error?.message || 'Failed to fetch historical data.');
        }
        throw new Error('Network error. Please check your internet connection.');
    }
};

export const searchLocation = async (query) => {
    try {
        const response = await api.get('/search.json', {
            params: {
                key: API_KEY,
                q: query,
            },
        });
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.error?.message || 'Failed to search locations.');
        }
        throw new Error('Network error. Please check your internet connection.');
    }
};

export const getAutoComplete = async (query) => {
    try {
        const response = await api.get('/search.json', {
            params: {
                key: API_KEY,
                q: query,
            },
        });
        return response.data;
    } catch (error) {
        return [];
    }
};
