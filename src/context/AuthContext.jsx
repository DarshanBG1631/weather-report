import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('weather-user');
        return saved ? JSON.parse(saved) : null;
    });
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return localStorage.getItem('weather-user') !== null;
    });

    useEffect(() => {
        if (user) {
            localStorage.setItem('weather-user', JSON.stringify(user));
        } else {
            localStorage.removeItem('weather-user');
        }
    }, [user]);

    const login = (email, password) => {
        const mockUser = {
            id: Date.now(),
            email,
            name: email.split('@')[0],
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        };
        setUser(mockUser);
        setIsAuthenticated(true);
        return mockUser;
    };

    const signup = (email, password, name) => {
        const mockUser = {
            id: Date.now(),
            email,
            name,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        };
        setUser(mockUser);
        setIsAuthenticated(true);
        return mockUser;
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
