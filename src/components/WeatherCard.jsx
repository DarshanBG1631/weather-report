import { Cloud, Droplets, Wind, Thermometer, Clock, Eye, Sun, Moon, Gauge } from 'lucide-react';

const WeatherCard = ({ weather, isDark }) => {
    if (!weather) return null;

    const { location, current } = weather;

    return (
        <div className="relative overflow-hidden rounded-2xl bg-white/10 dark:bg-black/20 backdrop-blur-md border border-white/20 dark:border-white/10 p-6 shadow-xl">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-blue-500/5 dark:to-purple-500/5" />

            <div className="relative z-10">
                {/* Location Header */}
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
                            {location.name}
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300">
                            {location.country}
                        </p>
                    </div>
                    <img
                        src={current.condition.icon}
                        alt={current.condition.text}
                        className="w-16 h-16"
                    />
                </div>

                {/* Temperature */}
                <div className="mb-6">
                    <div className="flex items-baseline">
                        <span className="text-6xl font-bold text-gray-800 dark:text-white">
                            {Math.round(current.temp_c)}°
                        </span>
                        <span className="text-xl text-gray-600 dark:text-gray-300 ml-2">C</span>
                    </div>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mt-1">
                        {current.condition.text}
                    </p>
                </div>

                {/* Weather Details Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div className="bg-white/5 dark:bg-white/5 rounded-xl p-4">
                        <div className="flex items-center space-x-2 mb-2">
                            <Thermometer className="w-4 h-4 text-blue-500" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Feels Like</span>
                        </div>
                        <p className="text-lg font-semibold text-gray-800 dark:text-white">
                            {Math.round(current.feelslike_c)}°C
                        </p>
                    </div>

                    <div className="bg-white/5 dark:bg-white/5 rounded-xl p-4">
                        <div className="flex items-center space-x-2 mb-2">
                            <Droplets className="w-4 h-4 text-blue-500" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Humidity</span>
                        </div>
                        <p className="text-lg font-semibold text-gray-800 dark:text-white">
                            {current.humidity}%
                        </p>
                    </div>

                    <div className="bg-white/5 dark:bg-white/5 rounded-xl p-4">
                        <div className="flex items-center space-x-2 mb-2">
                            <Wind className="w-4 h-4 text-blue-500" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Wind</span>
                        </div>
                        <p className="text-lg font-semibold text-gray-800 dark:text-white">
                            {current.wind_kph} km/h
                        </p>
                    </div>

                    <div className="bg-white/5 dark:bg-white/5 rounded-xl p-4">
                        <div className="flex items-center space-x-2 mb-2">
                            <Eye className="w-4 h-4 text-blue-500" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Visibility</span>
                        </div>
                        <p className="text-lg font-semibold text-gray-800 dark:text-white">
                            {current.vis_km} km
                        </p>
                    </div>

                    <div className="bg-white/5 dark:bg-white/5 rounded-xl p-4">
                        <div className="flex items-center space-x-2 mb-2">
                            <Gauge className="w-4 h-4 text-blue-500" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Pressure</span>
                        </div>
                        <p className="text-lg font-semibold text-gray-800 dark:text-white">
                            {current.pressure_mb} mb
                        </p>
                    </div>

                    <div className="bg-white/5 dark:bg-white/5 rounded-xl p-4">
                        <div className="flex items-center space-x-2 mb-2">
                            <Cloud className="w-4 h-4 text-blue-500" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Cloud</span>
                        </div>
                        <p className="text-lg font-semibold text-gray-800 dark:text-white">
                            {current.cloud}%
                        </p>
                    </div>
                </div>

                {/* Sunrise & Sunset */}
                {current.forecast?.forecastday && current.forecast.forecastday[0]?.astro && (
                    <div className="mt-4 grid grid-cols-2 gap-4">
                        <div className="bg-white/5 dark:bg-white/5 rounded-xl p-4">
                            <div className="flex items-center space-x-2 mb-2">
                                <Sun className="w-4 h-4 text-yellow-500" />
                                <span className="text-sm text-gray-600 dark:text-gray-400">Sunrise</span>
                            </div>
                            <p className="text-lg font-semibold text-gray-800 dark:text-white">
                                {current.forecast.forecastday[0].astro.sunrise}
                            </p>
                        </div>
                        <div className="bg-white/5 dark:bg-white/5 rounded-xl p-4">
                            <div className="flex items-center space-x-2 mb-2">
                                <Moon className="w-4 h-4 text-indigo-500" />
                                <span className="text-sm text-gray-600 dark:text-gray-400">Sunset</span>
                            </div>
                            <p className="text-lg font-semibold text-gray-800 dark:text-white">
                                {current.forecast.forecastday[0].astro.sunset}
                            </p>
                        </div>
                    </div>
                )}

                {/* Last Updated */}
                <div className="mt-4 flex items-center justify-end text-sm text-gray-500 dark:text-gray-400">
                    <Clock className="w-4 h-4 mr-1" />
                    Last updated: {current.last_updated}
                </div>
            </div>
        </div>
    );
};

export default WeatherCard;
