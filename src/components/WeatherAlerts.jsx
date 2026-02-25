import { AlertTriangle, X, Bell, BellOff } from 'lucide-react';
import { useState } from 'react';

const WeatherAlerts = ({ alerts }) => {
    const [dismissed, setDismissed] = useState([]);
    const [isExpanded, setIsExpanded] = useState(true);

    if (!alerts || alerts.alert.length === 0) return null;

    const activeAlerts = alerts.alert.filter(alert => !dismissed.includes(alert.event));

    const handleDismiss = (event) => {
        setDismissed([...dismissed, event]);
    };

    if (activeAlerts.length === 0) return null;

    return (
        <div className="space-y-2">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between p-3 bg-red-500/20 dark:bg-red-600/20 rounded-xl border border-red-500/30"
            >
                <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                    <span className="font-semibold text-red-700 dark:text-red-400">
                        Weather Alerts ({activeAlerts.length})
                    </span>
                </div>
            </button>

            {isExpanded && (
                <div className="space-y-2">
                    {activeAlerts.map((alert, index) => (
                        <div
                            key={index}
                            className="relative p-4 bg-red-500/10 dark:bg-red-600/10 rounded-xl border border-red-500/20"
                        >
                            <button
                                onClick={() => handleDismiss(alert.event)}
                                className="absolute top-2 right-2 p-1 hover:bg-red-500/20 rounded transition-colors"
                            >
                                <X className="w-4 h-4 text-red-500" />
                            </button>

                            <div className="flex items-start space-x-3">
                                <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="font-semibold text-red-700 dark:text-red-400">
                                        {alert.event}
                                    </h4>
                                    <p className="text-sm text-red-600 dark:text-red-300 mt-1">
                                        {alert.desc}
                                    </p>
                                    {alert.effective && (
                                        <p className="text-xs text-red-500/70 mt-2">
                                            Effective: {new Date(alert.effective).toLocaleString()}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// Notification permission handler
export const useWeatherNotifications = () => {
    const [permission, setPermission] = useState(Notification.permission);
    const [enabled, setEnabled] = useState(false);

    const requestPermission = async () => {
        if (!('Notification' in window)) {
            alert('This browser does not support desktop notifications');
            return;
        }

        const result = await Notification.requestPermission();
        setPermission(result);
        setEnabled(result === 'granted');
    };

    const sendNotification = (title, body) => {
        if (permission === 'granted') {
            new Notification(title, {
                body,
                icon: '/weather-icon.png',
            });
        }
    };

    return { permission, enabled, requestPermission, sendNotification };
};

export default WeatherAlerts;
