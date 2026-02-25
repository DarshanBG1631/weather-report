import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useForecast } from '../hooks/useWeather';
import { getWeatherGradient } from '../utils/helpers';
import SearchBar from '../components/SearchBar';
import ForecastCard from '../components/ForecastCard';
import ExtendedForecast from '../components/ExtendedForecast';
import WeatherCharts from '../components/WeatherCharts';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import WeatherAlerts from '../components/WeatherAlerts';
import { Calendar, Cloud } from 'lucide-react';

const Forecast = () => {
    const [city, setCity] = useState('');
    const { isDark } = useTheme();
    const { forecast, loading, error, refetch } = useForecast(city);

    const handleSearch = (searchCity) => {
        setCity(searchCity);
    };

    // Fetch 7-day forecast
    const { forecast: sevenDayForecast, loading: sevenDayLoading, error: sevenDayError } = useForecast(city || '');

    const gradient = forecast
        ? getWeatherGradient(forecast.forecast?.forecastday?.[0]?.day?.condition?.text, isDark)
        : getWeatherGradient('default', isDark);

    return (
        <div
            className="min-h-screen transition-all duration-700"
            style={{ background: gradient }}
        >
            <div className="min-h-screen bg-black/10 dark:bg-black/30 backdrop-blur-sm pt-20 pb-12 px-4">
                <div className="max-w-6xl mx-auto space-y-8">
                    {/* Header */}
                    <div className="text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                            <Calendar className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">
                            Weather Forecast
                        </h1>
                        <p className="text-white/80 text-lg">
                            7-day weather forecast with interactive charts
                        </p>
                    </div>

                    {/* Search */}
                    <div className="flex justify-center">
                        <SearchBar
                            onSearch={handleSearch}
                            placeholder="Enter city name..."
                        />
                    </div>

                    {/* Content */}
                    <div className="space-y-8">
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

                        {forecast && !loading && (
                            <>
                                {/* Weather Alerts */}
                                {forecast.alerts?.alert && forecast.alerts.alert.length > 0 && (
                                    <WeatherAlerts alerts={forecast.alerts} />
                                )}

                                {/* 7-Day Extended Forecast */}
                                <ExtendedForecast forecast={sevenDayForecast || forecast} isDark={isDark} />

                                {/* 3-Day Forecast Cards */}
                                <ForecastCard forecast={forecast} isDark={isDark} />

                                {/* Interactive Charts */}
                                <WeatherCharts forecast={forecast} isDark={isDark} />
                            </>
                        )}

                        {!forecast && !loading && !error && (
                            <div className="text-center py-12">
                                <Cloud className="w-16 h-16 text-white/50 mx-auto mb-4" />
                                <p className="text-white/70 text-lg">
                                    Search for a city to see the forecast
                                </p>
                                <p className="text-white/50 mt-2">
                                    Get 7-day weather forecast with interactive charts
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Forecast;
