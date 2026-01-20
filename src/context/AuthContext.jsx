import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

// Base URL for Backend - Update this once the backend URL is confirmed
const API_BASE_URL = '/api';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    const fetchProfile = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/auth/me`);
            const backendUser = res.data;
            // Normalize user data to match frontend expectations
            const user = {
                ...backendUser,
                name: backendUser.name || backendUser.username, // Handle potential field mismatch
                id: backendUser._id || backendUser.id
            };
            setUser(user);
        } catch (err) {
            console.error('Error fetching profile:', err);
            // If token is invalid (401), logout
            if (err.response && err.response.status === 401) {
                logout();
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            fetchProfile();
        } else {
            delete axios.defaults.headers.common['Authorization'];
            setLoading(false);
        }
    }, [token]);

    const login = async (email, password, optionalName = null) => {
        try {
            const res = await axios.post(`${API_BASE_URL}/auth/login`, { email, password });
            const { token, user: backendUser } = res.data;

            // Fallback user if backend doesn't send user object
            const user = backendUser || { email, name: optionalName || email.split('@')[0] };

            localStorage.setItem('token', token);
            setToken(token);
            setUser(user);
            return { success: true };
        } catch (err) {
            console.error('Login error full details:', err.response || err);

            let errorMessage = 'Login failed';
            if (err.response) {
                if (err.response.status === 500) {
                    errorMessage = 'Server Error (500). Please ensure the backend server is running and the database is connected.';
                } else {
                    errorMessage = err.response.data?.message || err.response.data?.msg || `Error: ${err.response.status}`;
                }
            } else if (err.request) {
                errorMessage = 'No response from server. Please check your internet connection or if the backend is down.';
            } else {
                errorMessage = err.message;
            }

            return {
                success: false,
                error: errorMessage
            };
        }
    };

    const register = async (userData) => {
        try {
            const payload = {
                username: userData.name,
                email: userData.email,
                password: userData.password
            };
            const res = await axios.post(`${API_BASE_URL}/auth/register`, payload);
            return { success: true, data: res.data };
        } catch (err) {
            console.error('Registration error full details:', err.response || err);

            let errorMessage = 'Registration failed';
            if (err.response) {
                if (err.response.status === 500) {
                    errorMessage = 'Server Error (500). Please ensure the backend server is running and the database is connected.';
                } else {
                    errorMessage = err.response.data?.message || err.response.data?.msg || `Error: ${err.response.status}`;
                }
            } else if (err.request) {
                errorMessage = 'No response from server. Please check your internet connection or if the backend is down.';
            } else {
                errorMessage = err.message;
            }

            return {
                success: false,
                error: errorMessage
            };
        }
    };

    const updateProfile = async (profileData) => {
        try {
            const res = await axios.put(`${API_BASE_URL}/auth/profile`, profileData);

            // Update local state with the actual data from backend
            const updatedUser = res.data;
            setUser(updatedUser);

            return { success: true };
        } catch (err) {
            console.error('Profile update error:', err);
            return { success: false, error: err.response?.data?.msg || 'Failed to update profile' };
        }
    };

    const changePassword = async (currentPassword, newPassword) => {
        try {
            const res = await axios.post(`${API_BASE_URL}/auth/change-password`, { currentPassword, newPassword });
            return { success: true, message: res.data.msg || 'Password updated successfully' };
        } catch (err) {
            console.error('Password change error:', err);
            return { success: false, error: err.response?.data?.msg || 'Failed to update password' };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateProfile, changePassword }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
