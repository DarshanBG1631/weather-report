import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, LogOut, Cloud, Home, Clock, Calendar, User } from 'lucide-react';

const Navbar = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const { isDark, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    if (!isAuthenticated) return null;

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 dark:bg-black/20 backdrop-blur-md border-b border-white/20 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="flex items-center space-x-2 group">
                        <Cloud className="w-8 h-8 text-blue-600 group-hover:text-blue-500 transition-colors" />
                        <span className="text-xl font-bold text-gray-900">
                            Weather<span className="text-blue-600">App</span>
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-1">
                        <Link
                            to="/"
                            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${isActive('/')
                                ? 'bg-blue-500/20 text-blue-500'
                                : 'text-gray-600 dark:text-gray-300 hover:bg-white/10 hover:text-gray-800 dark:hover:text-white'
                                }`}
                        >
                            <Home className="w-4 h-4" />
                            <span>Dashboard</span>
                        </Link>
                        <Link
                            to="/history"
                            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${isActive('/history')
                                ? 'bg-blue-500/20 text-blue-500'
                                : 'text-gray-600 dark:text-gray-300 hover:bg-white/10 hover:text-gray-800 dark:hover:text-white'
                                }`}
                        >
                            <Clock className="w-4 h-4" />
                            <span>History</span>
                        </Link>
                        <Link
                            to="/forecast"
                            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${isActive('/forecast')
                                ? 'bg-blue-500/20 text-blue-500'
                                : 'text-gray-600 dark:text-gray-300 hover:bg-white/10 hover:text-gray-800 dark:hover:text-white'
                                }`}
                        >
                            <Calendar className="w-4 h-4" />
                            <span>Forecast</span>
                        </Link>
                    </div>

                    <div className="flex items-center space-x-3">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg bg-white/10 dark:bg-white/5 hover:bg-white/20 dark:hover:bg-white/10 transition-all"
                        >
                            {isDark ? (
                                <Sun className="w-5 h-5 text-yellow-500" />
                            ) : (
                                <Moon className="w-5 h-5 text-gray-600" />
                            )}
                        </button>

                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center border-2 border-blue-500">
                                <User className="w-5 h-5 text-white" />
                            </div>
                            <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-200">
                                {user?.name}
                            </span>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="flex items-center space-x-1 px-3 py-2 rounded-lg bg-red-500/20 text-red-500 hover:bg-red-500/30 transition-all"
                        >
                            <LogOut className="w-4 h-4" />
                            <span className="hidden sm:block text-sm">Logout</span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
