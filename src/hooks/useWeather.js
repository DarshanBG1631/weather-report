import { useState, useEffect, useCallback } from 'react';
import { getCurrentWeather, getForecast, getWeatherHistory } from '../services/weatherService';
import { addRecentSearch } from '../utils/helpers';

export const useWeather = (city) => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchWeather = useCallback(async (cityName) => {
        if (!cityName) return;

        setLoading(true);
        setError(null);

        try {
            const data = await getCurrentWeather(cityName);
            setWeather(data);
            addRecentSearch(cityName);
        } catch (err) {
            setError(err.message);
            setWeather(null);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (city) {
            fetchWeather(city);
        }
    }, [city, fetchWeather]);

    return { weather, loading, error, refetch: fetchWeather };
};

export const useForecast = (city) => {
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchForecast = useCallback(async (cityName, days = 3) => {
        if (!cityName) return;

        setLoading(true);
        setError(null);

        try {
            const data = await getForecast(cityName, days);
            setForecast(data);
        } catch (err) {
            setError(err.message);
            setForecast(null);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (city) {
            fetchForecast(city);
        }
    }, [city, fetchForecast]);

    return { forecast, loading, error, refetch: fetchForecast };
};

export const useWeatherHistory = (city, date) => {
    const [history, setHistory] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchHistory = useCallback(async (cityName, dateStr) => {
        if (!cityName || !dateStr) return;

        setLoading(true);
        setError(null);

        try {
            const data = await getWeatherHistory(cityName, dateStr);
            setHistory(data);
        } catch (err) {
            setError(err.message);
            setHistory(null);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (city && date) {
            fetchHistory(city, date);
        }
    }, [city, date, fetchHistory]);

    return { history, loading, error, refetch: fetchHistory };
};
