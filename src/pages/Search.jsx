import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useWeather, useForecast } from '../hooks/useWeather';
import { getWeatherGradient } from '../utils/helpers';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import ForecastCard from '../components/ForecastCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import RecentSearches from '../components/RecentSearches';
import Favorites from '../components/Favorites';
import { Search as SearchIcon, Cloud, MapPin } from 'lucide-react';

const Search = () => {
    const [city, setCity] = useState('');
    const { isDark } = useTheme();
    const { weather, loading, error, refetch } = useWeather(city);
    const { forecast } = useForecast(city);

    const handleSearch = (searchCity) => {
        setCity(searchCity);
    };

    const gradient = weather
        ? getWeatherGradient(weather.current?.condition?.text, isDark)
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
                            <SearchIcon className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">
                            Search Location
                        </h1>
                        <p className="text-white/80 text-lg">
                            Find weather information for any city
                        </p>
                    </div>

                    {/* Search */}
                    <div className="flex justify-center mb-8">
                        <SearchBar
                            onSearch={handleSearch}
                            placeholder="Enter city name..."
                        />
                    </div>

                    {/* Sidebar Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Recent Searches */}
                            {!weather && !loading && (
                                <div className="flex justify-center mb-6">
                                    <RecentSearches onSearch={handleSearch} />
                                </div>
                            )}

                            {/* Content */}
                            {loading && (
                                <div className="flex justify-center py-12">
                                    <LoadingSpinner size="lg" />
                                </div>
                            )}

                            {error && !loading && (
                                <ErrorMessage
                                    message={error}
                                    onRetry={() => city && refetch(city)}
                                />
                            )}

                            {weather && !loading && (
                                <>
                                    <WeatherCard weather={weather} isDark={isDark} />
                                    {forecast && forecast.forecast?.forecastday && (
                                        <ForecastCard forecast={forecast} isDark={isDark} />
                                    )}
                                </>
                            )}

                            {!weather && !loading && !error && (
                                <div className="text-center py-12">
                                    <Cloud className="w-16 h-16 text-white/50 mx-auto mb-4" />
                                    <p className="text-white/70 text-lg">
                                        Enter a city name to search
                                    </p>
                                    <p className="text-white/50 mt-2">
                                        Search for any city worldwide
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-4">
                            <Favorites onSearch={handleSearch} currentCity={city} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Search;
