import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { setSentryUser, clearSentryUser } from '../utils/sentry';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const savedToken = localStorage.getItem('hiresense_token');
        const savedUser = localStorage.getItem('hiresense_user');
        if (savedToken && savedUser) {
            try {
                setToken(savedToken);
                setUser(JSON.parse(savedUser));
            } catch {
                localStorage.removeItem('hiresense_token');
                localStorage.removeItem('hiresense_user');
            }
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        const { data } = await api.post('/auth/login', { email, password });
        setToken(data.token);
        setUser(data.user);
        setSentryUser(data.user);
        localStorage.setItem('hiresense_token', data.token);
        localStorage.setItem('hiresense_user', JSON.stringify(data.user));
        return data;
    };

    const signup = async (email, password, name, role) => {
        const { data } = await api.post('/auth/signup', { email, password, name, role });
        setToken(data.token);
        setUser(data.user);
        setSentryUser(data.user);
        localStorage.setItem('hiresense_token', data.token);
        localStorage.setItem('hiresense_user', JSON.stringify(data.user));
        return data;
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        clearSentryUser();
        localStorage.removeItem('hiresense_token');
        localStorage.removeItem('hiresense_user');
    };

    const updateUser = (updatedUserData) => {
        setUser(updatedUserData);
        localStorage.setItem('hiresense_user', JSON.stringify(updatedUserData));
    };

    const value = {
        user,
        token,
        loading,
        login,
        signup,
        logout,
        updateUser,
        isAuthenticated: !!token,
        isCandidate: user?.role === 'candidate',
        isRecruiter: user?.role === 'recruiter',
        isAdmin: user?.role === 'admin',
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
