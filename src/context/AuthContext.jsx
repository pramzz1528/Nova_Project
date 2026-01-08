import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

// Base URL for Backend - Update this once the backend URL is confirmed
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            // Fetch user profile if needed
            // fetchProfile();
        } else {
            delete axios.defaults.headers.common['Authorization'];
        }
        setLoading(false);
    }, [token]);

    const login = async (email, password) => {
        try {
            // const res = await axios.post(`${API_BASE_URL}/auth/login`, { email, password });
            // const { token, user } = res.data;

            // Mock Login for now
            const mockToken = 'mock-jwt-token';
            const mockUser = { id: 1, name: 'John Doe', email, profession: 'it' };

            localStorage.setItem('token', mockToken);
            setToken(mockToken);
            setUser(mockUser);
            return { success: true };
        } catch (err) {
            return { success: false, error: err.response?.data?.message || 'Login failed' };
        }
    };

    const register = async (userData) => {
        try {
            // const res = await axios.post(`${API_BASE_URL}/auth/register`, userData);
            // Mock Register
            return { success: true };
        } catch (err) {
            return { success: false, error: err.response?.data?.message || 'Registration failed' };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
