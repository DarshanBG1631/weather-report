import { AlertCircle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ message, onRetry }) => {
    return (
        <div className="flex flex-col items-center justify-center p-8 bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-2xl border border-red-200 dark:border-red-800/30">
            <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
            <p className="text-lg text-gray-700 dark:text-gray-300 text-center mb-4">
                {message || 'Something went wrong. Please try again.'}
            </p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="flex items-center space-x-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                >
                    <RefreshCw className="w-4 h-4" />
                    <span>Retry</span>
                </button>
            )}
        </div>
    );
};

export default ErrorMessage;
