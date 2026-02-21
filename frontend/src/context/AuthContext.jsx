import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    // Restore session from localStorage on mount
    useEffect(() => {
        const storedToken = localStorage.getItem('fleetflow_token');
        const storedUser = localStorage.getItem('fleetflow_user');
        if (storedToken && storedUser) {
            try {
                setToken(storedToken);
                setUser(JSON.parse(storedUser));
            } catch {
                localStorage.removeItem('fleetflow_token');
                localStorage.removeItem('fleetflow_user');
            }
        }
        setLoading(false);
    }, []);

    const _persist = (token, user) => {
        localStorage.setItem('fleetflow_token', token);
        localStorage.setItem('fleetflow_user', JSON.stringify(user));
        setToken(token);
        setUser(user);
    };

    const login = useCallback(async (email, password) => {
        const data = await authService.login({ email, password });
        _persist(data.token, data.user);
        return data.user;
    }, []);

    const register = useCallback(async (formData) => {
        const data = await authService.register(formData);
        _persist(data.token, data.user);
        return data.user;
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('fleetflow_token');
        localStorage.removeItem('fleetflow_user');
        setToken(null);
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};
