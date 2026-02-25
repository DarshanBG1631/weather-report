import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useWeatherHistory } from '../hooks/useWeather';
import { getWeatherGradient } from '../utils/helpers';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { Clock, Calendar, Droplets, Wind, Thermometer, Cloud } from 'lucide-react';

const History = () => {
    const [city, setCity] = useState('');
    const [date, setDate] = useState('');
    const { isDark } = useTheme();
    const { history, loading, error, refetch } = useWeatherHistory(city, date);

    const handleSearch = (searchCity) => {
        setCity(searchCity);
    };

    const handleDateChange = (e) => {
        setDate(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (city && date) {
            refetch(city, date);
        }
    };

    // Get today's date for max date attribute
    const today = new Date().toISOString().split('T')[0];

    // Calculate minimum date (7 days ago for WeatherAPI)
    const minDate = new Date();
    minDate.setDate(minDate.getDate() - 7);
    const minDateStr = minDate.toISOString().split('T')[0];

    const gradient = history
        ? getWeatherGradient(history.forecast?.forecastday?.[0]?.day?.condition?.text, isDark)
        : getWeatherGradient('default', isDark);

    return (
        <div
            className="min-h-screen transition-all duration-700"
            style={{ background: gradient }}
        >
            <div className="min-h-screen bg-black/10 dark:bg-black/30 backdrop-blur-sm pt-20 pb-12 px-4">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                            <Clock className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">
                            Weather History
                        </h1>
                        <p className="text-white/80 text-lg">
                            View historical weather data
                        </p>
                    </div>

                    {/* Search Form */}
                    <div className="flex flex-col items-center space-y-4 mb-8">
                        <SearchBar
                            onSearch={handleSearch}
                            placeholder="Enter city name..."
                        />

                        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
                            <div className="flex-1">
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="date"
                                        value={date}
                                        onChange={handleDateChange}
                                        min={minDateStr}
                                        max={today}
                                        className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={!city || !date}
                                className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/50 text-white font-semibold rounded-xl transition-all"
                            >
                                View History
                            </button>
                        </form>
                    </div>

                    {/* Content */}
                    <div className="space-y-6">
                        {loading && (
                            <div className="flex justify-center py-12">
                                <LoadingSpinner size="lg" />
                            </div>
                        )}

                        {error && !loading && (
                            <ErrorMessage
                                message={error}
                                onRetry={() => city && date && refetch(city, date)}
                            />
                        )}

                        {history && !loading && (
                            <div className="bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-2xl border border-white/20 dark:border-white/10 p-6 shadow-xl">
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                                            {history.location.name}, {history.location.country}
                                        </h2>
                                        <p className="text-gray-600 dark:text-gray-300">
                                            {new Date(history.forecast.forecastday[0].date).toLocaleDateString('en-US', {
                                                weekday: 'long',
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                    <img
                                        src={history.forecast.forecastday[0].day.condition.icon}
                                        alt={history.forecast.forecastday[0].day.condition.text}
                                        className="w-16 h-16"
                                    />
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                                    <div className="bg-white/5 dark:bg-white/5 rounded-xl p-4">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <Thermometer className="w-4 h-4 text-blue-500" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Avg Temp</span>
                                        </div>
                                        <p className="text-2xl font-bold text-gray-800 dark:text-white">
                                            {Math.round(history.forecast.forecastday[0].day.avgtemp_c)}°C
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            {Math.round(history.forecast.forecastday[0].day.mintemp_c)}° / {Math.round(history.forecast.forecastday[0].day.maxtemp_c)}°
                                        </p>
                                    </div>

                                    <div className="bg-white/5 dark:bg-white/5 rounded-xl p-4">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <Cloud className="w-4 h-4 text-blue-500" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Condition</span>
                                        </div>
                                        <p className="text-lg font-semibold text-gray-800 dark:text-white">
                                            {history.forecast.forecastday[0].day.condition.text}
                                        </p>
                                    </div>

                                    <div className="bg-white/5 dark:bg-white/5 rounded-xl p-4">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <Droplets className="w-4 h-4 text-blue-500" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Humidity</span>
                                        </div>
                                        <p className="text-2xl font-bold text-gray-800 dark:text-white">
                                            {history.forecast.forecastday[0].day.avghumidity}%
                                        </p>
                                    </div>

                                    <div className="bg-white/5 dark:bg-white/5 rounded-xl p-4">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <Wind className="w-4 h-4 text-blue-500" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Wind</span>
                                        </div>
                                        <p className="text-2xl font-bold text-gray-800 dark:text-white">
                                            {Math.round(history.forecast.forecastday[0].day.maxwind_kph)} km/h
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {!history && !loading && !error && (
                            <div className="text-center py-12">
                                <Clock className="w-16 h-16 text-white/50 mx-auto mb-4" />
                                <p className="text-white/70 text-lg">
                                    Select a city and date to view historical weather
                                </p>
                                <p className="text-white/50 mt-2">
                                    Historical data is available for the past 7 days
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default History;
