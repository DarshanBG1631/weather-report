import { useState } from 'react';
import { ChevronLeft, ChevronRight, Droplets, Wind, Sun, Moon } from 'lucide-react';

const ExtendedForecast = ({ forecast, isDark }) => {
    const [startIndex, setStartIndex] = useState(0);

    if (!forecast || !forecast.forecast?.forecastday) return null;

    const forecastDays = forecast.forecast.forecastday;
    const itemsPerPage = 3;
    const totalPages = Math.ceil(forecastDays.length / itemsPerPage);

    const visibleDays = forecastDays.slice(startIndex, startIndex + itemsPerPage);

    const handlePrev = () => {
        setStartIndex(Math.max(0, startIndex - itemsPerPage));
    };

    const handleNext = () => {
        setStartIndex(Math.min(forecastDays.length - itemsPerPage, startIndex + itemsPerPage));
    };

    return (
        <div className="bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-2xl border border-white/20 dark:border-white/10 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                    7-Day Forecast
                </h3>

                <div className="flex space-x-2">
                    <button
                        onClick={handlePrev}
                        disabled={startIndex === 0}
                        className="p-2 rounded-lg bg-white/10 dark:bg-white/5 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    </button>
                    <button
                        onClick={handleNext}
                        disabled={startIndex >= forecastDays.length - itemsPerPage}
                        className="p-2 rounded-lg bg-white/10 dark:bg-white/5 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <ChevronRight className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {visibleDays.map((day, index) => (
                    <div
                        key={index}
                        className="relative overflow-hidden rounded-xl bg-white/5 dark:bg-white/5 p-4 hover:scale-105 transition-transform cursor-pointer"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div>
                                <p className="font-semibold text-gray-800 dark:text-white">
                                    {index === 0 ? 'Today' : new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                </p>
                            </div>
                            <img
                                src={day.day.condition.icon}
                                alt={day.day.condition.text}
                                className="w-10 h-10"
                            />
                        </div>

                        <div className="flex items-baseline justify-between mb-3">
                            <span className="text-2xl font-bold text-gray-800 dark:text-white">
                                {Math.round(day.day.avgtemp_c)}°
                            </span>
                            <div className="text-right">
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {Math.round(day.day.maxtemp_c)}° / {Math.round(day.day.mintemp_c)}°
                                </p>
                            </div>
                        </div>

                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 truncate">
                            {day.day.condition.text}
                        </p>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex items-center space-x-1">
                                <Droplets className="w-3 h-3 text-blue-500" />
                                <span className="text-gray-600 dark:text-gray-300">
                                    {day.day.avghumidity}%
                                </span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <Wind className="w-3 h-3 text-blue-500" />
                                <span className="text-gray-600 dark:text-gray-300">
                                    {Math.round(day.day.maxwind_kph)} km/h
                                </span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <Sun className="w-3 h-3 text-yellow-500" />
                                <span className="text-gray-600 dark:text-gray-300">
                                    {day.astro.sunrise}
                                </span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <Moon className="w-3 h-3 text-indigo-500" />
                                <span className="text-gray-600 dark:text-gray-300">
                                    {day.astro.sunset}
                                </span>
                            </div>
                        </div>

                        {/* Rain chance indicator */}
                        {day.day.daily_chance_of_rain > 30 && (
                            <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-gray-500 dark:text-gray-400">Rain</span>
                                    <span className="text-blue-500 font-medium">
                                        {day.day.daily_chance_of_rain}%
                                    </span>
                                </div>
                                <div className="mt-1 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-blue-500 rounded-full"
                                        style={{ width: `${day.day.daily_chance_of_rain}%` }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Page indicators */}
            {totalPages > 1 && (
                <div className="flex justify-center mt-4 space-x-2">
                    {Array.from({ length: totalPages }).map((_, i) => (
                        <div
                            key={i}
                            className={`w-2 h-2 rounded-full transition-colors ${Math.floor(startIndex / itemsPerPage) === i
                                    ? 'bg-blue-500'
                                    : 'bg-gray-300 dark:bg-gray-600'
                                }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ExtendedForecast;
