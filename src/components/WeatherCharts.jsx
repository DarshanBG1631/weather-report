import { useState } from 'react';
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from 'recharts';
import { TrendingUp, Droplets, Wind } from 'lucide-react';

const WeatherCharts = ({ forecast, isDark }) => {
    const [activeChart, setActiveChart] = useState('temperature');

    if (!forecast || !forecast.forecast?.forecastday) return null;

    const chartData = forecast.forecast.forecastday.map(day => ({
        date: new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }),
        maxTemp: Math.round(day.day.maxtemp_c),
        minTemp: Math.round(day.day.mintemp_c),
        avgTemp: Math.round(day.day.avgtemp_c),
        humidity: Math.round(day.day.avghumidity),
        wind: Math.round(day.day.maxwind_kph),
        rain: Math.round(day.day.daily_chance_of_rain),
    }));

    const colors = {
        primary: isDark ? '#60a5fa' : '#3b82f6',
        secondary: isDark ? '#a78bfa' : '#8b5cf6',
        text: isDark ? '#e5e7eb' : '#374151',
        grid: isDark ? '#374151' : '#e5e7eb',
        background: isDark ? '#1f2937' : '#ffffff',
    };

    return (
        <div className="bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-2xl border border-white/20 dark:border-white/10 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                    Weather Analysis
                </h3>

                <div className="flex space-x-2">
                    <button
                        onClick={() => setActiveChart('temperature')}
                        className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${activeChart === 'temperature'
                                ? 'bg-blue-500 text-white'
                                : 'bg-white/10 dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:bg-white/20'
                            }`}
                    >
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-sm">Temperature</span>
                    </button>
                    <button
                        onClick={() => setActiveChart('humidity')}
                        className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${activeChart === 'humidity'
                                ? 'bg-blue-500 text-white'
                                : 'bg-white/10 dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:bg-white/20'
                            }`}
                    >
                        <Droplets className="w-4 h-4" />
                        <span className="text-sm">Humidity</span>
                    </button>
                    <button
                        onClick={() => setActiveChart('wind')}
                        className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${activeChart === 'wind'
                                ? 'bg-blue-500 text-white'
                                : 'bg-white/10 dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:bg-white/20'
                            }`}
                    >
                        <Wind className="w-4 h-4" />
                        <span className="text-sm">Wind</span>
                    </button>
                </div>
            </div>

            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    {activeChart === 'temperature' ? (
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
                            <XAxis
                                dataKey="date"
                                tick={{ fill: colors.text }}
                                axisLine={{ stroke: colors.grid }}
                            />
                            <YAxis
                                tick={{ fill: colors.text }}
                                axisLine={{ stroke: colors.grid }}
                                unit="°"
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: colors.background,
                                    border: `1px solid ${colors.grid}`,
                                    borderRadius: '8px',
                                }}
                                labelStyle={{ color: colors.text }}
                            />
                            <Legend />
                            <Line
                                type="monotone"
                                dataKey="maxTemp"
                                name="Max °C"
                                stroke={colors.primary}
                                strokeWidth={2}
                                dot={{ fill: colors.primary, r: 4 }}
                                activeDot={{ r: 6 }}
                            />
                            <Line
                                type="monotone"
                                dataKey="minTemp"
                                name="Min °C"
                                stroke={colors.secondary}
                                strokeWidth={2}
                                dot={{ fill: colors.secondary, r: 4 }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    ) : activeChart === 'humidity' ? (
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
                            <XAxis
                                dataKey="date"
                                tick={{ fill: colors.text }}
                                axisLine={{ stroke: colors.grid }}
                            />
                            <YAxis
                                tick={{ fill: colors.text }}
                                axisLine={{ stroke: colors.grid }}
                                unit="%"
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: colors.background,
                                    border: `1px solid ${colors.grid}`,
                                    borderRadius: '8px',
                                }}
                                labelStyle={{ color: colors.text }}
                            />
                            <Legend />
                            <Bar
                                dataKey="humidity"
                                name="Humidity %"
                                fill={colors.primary}
                                radius={[4, 4, 0, 0]}
                            />
                            <Bar
                                dataKey="rain"
                                name="Rain Chance %"
                                fill={colors.secondary}
                                radius={[4, 4, 0, 0]}
                            />
                        </BarChart>
                    ) : (
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
                            <XAxis
                                dataKey="date"
                                tick={{ fill: colors.text }}
                                axisLine={{ stroke: colors.grid }}
                            />
                            <YAxis
                                tick={{ fill: colors.text }}
                                axisLine={{ stroke: colors.grid }}
                                unit=" km/h"
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: colors.background,
                                    border: `1px solid ${colors.grid}`,
                                    borderRadius: '8px',
                                }}
                                labelStyle={{ color: colors.text }}
                            />
                            <Legend />
                            <Line
                                type="monotone"
                                dataKey="wind"
                                name="Wind (km/h)"
                                stroke={colors.primary}
                                strokeWidth={2}
                                dot={{ fill: colors.primary, r: 4 }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    )}
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default WeatherCharts;
