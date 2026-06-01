import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [accountDeleted, setAccountDeleted] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');
        if (token && storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    // Intercept 403 ACCOUNT_DELETED responses globally
    useEffect(() => {
        const interceptor = api.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response?.status === 403 && error.response?.data?.error === 'ACCOUNT_DELETED') {
                    setAccountDeleted(true);
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    setUser(null);
                }
                return Promise.reject(error);
            }
        );
        return () => api.interceptors.response.eject(interceptor);
    }, []);

    const login = async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        const { token, id, name, role } = response.data;
        
        const userData = { id, name, email, role };
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        setAccountDeleted(false);
        setUser(userData);
    };

    const register = async (name, email, password) => {
        await api.post('/auth/register', { name, email, password });
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setAccountDeleted(false);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading, accountDeleted, setAccountDeleted }}>
            {children}
        </AuthContext.Provider>
    );
};
