import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useWeather, useForecast } from '../hooks/useWeather';
import { getWeatherGradient, isNightTime } from '../utils/helpers';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import ForecastCard from '../components/ForecastCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import WeatherCharts from '../components/WeatherCharts';
import WeatherAlerts from '../components/WeatherAlerts';
import { Cloud, Search } from 'lucide-react';

const Dashboard = () => {
    const [city, setCity] = useState('');
    const [hasSearched, setHasSearched] = useState(false);
    const { isDark } = useTheme();
    const { weather, loading, error, refetch } = useWeather(city);
    const { forecast } = useForecast(city);

    const handleSearch = (searchCity) => {
        setCity(searchCity);
        setHasSearched(true);
    };

    const nightTime = isNightTime(weather?.location);

    const gradient = hasSearched && weather
        ? getWeatherGradient(weather.current?.condition?.text, isDark, nightTime)
        : 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)';

    return (
        <div
            className="min-h-screen transition-all duration-700"
            style={{ background: gradient }}
        >
            <div className="min-h-screen bg-black/10 dark:bg-black/30 backdrop-blur-sm pt-20 pb-12 px-4">
                <div className="max-w-4xl mx-auto space-y-8">
                    {/* Header */}
                    <div className="text-center">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-4">
                            <Cloud className="w-10 h-10 text-blue-400" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">
                            Weather Dashboard
                        </h1>
                        <p className="text-white/70 text-lg">
                            Search for a city to get detailed weather information
                        </p>
                    </div>

                    {/* Search */}
                    <div className="flex justify-center">
                        <SearchBar
                            onSearch={handleSearch}
                            placeholder="Search for a city..."
                            defaultValue=""
                        />
                    </div>

                    {/* Quick Search Options */}
                    {!hasSearched && (
                        <div className="flex flex-wrap justify-center gap-3">
                            {['London', 'New York', 'Tokyo', 'Paris', 'Sydney', 'Dubai'].map((city) => (
                                <button
                                    key={city}
                                    onClick={() => handleSearch(city)}
                                    className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors text-sm font-medium"
                                >
                                    {city}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Content */}
                    <div className="space-y-6">
                        {loading && hasSearched && (
                            <div className="flex justify-center py-12">
                                <LoadingSpinner size="lg" />
                            </div>
                        )}

                        {error && !loading && hasSearched && (
                            <ErrorMessage
                                message={error}
                                onRetry={() => city && refetch(city)}
                            />
                        )}

                        {weather && !loading && hasSearched && (
                            <>
                                {/* Weather Alerts */}
                                {forecast?.alerts?.alert && forecast.alerts.alert.length > 0 && (
                                    <WeatherAlerts alerts={forecast.alerts} />
                                )}

                                {/* Current Weather */}
                                <WeatherCard weather={weather} isDark={isDark} />

                                {/* 3-Day Forecast */}
                                {forecast && forecast.forecast?.forecastday && (
                                    <ForecastCard forecast={forecast} isDark={isDark} />
                                )}

                                {/* Interactive Charts */}
                                {forecast && forecast.forecast?.forecastday && (
                                    <WeatherCharts forecast={forecast} isDark={isDark} />
                                )}
                            </>
                        )}

                        {!hasSearched && !loading && (
                            <div className="text-center py-8">
                                <Search className="w-16 h-16 text-white/30 mx-auto mb-4" />
                                <p className="text-white/60 text-lg">
                                    Enter a city name above to search
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
