import { useState } from 'react';
import { loginApi, registerApi } from '../api/auth';

export const useAuth = () => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const login = async (formData) => {
        setIsLoading(true);
        setError('');
        
        try {
            const response = await loginApi(formData);
            setUser(response);
            setIsAuthenticated(true);
            return { success: true };
        } catch (err) {
            setError(err.message || 'Ошибка при входе');
            return { success: false, error: err.message };
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (formData) => {
        setIsLoading(true);
        setError('');
        
        try {
            const response = await registerApi(formData);
            setUser(response);
            setIsAuthenticated(true);
            return { success: true };
        } catch (err) {
            setError(err.message || 'Ошибка при регистрации');
            return { success: false, error: err.message };
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        setError('');
    };

    return {
        user,
        isAuthenticated,
        isLoading,
        error,
        login,
        register,
        logout
    };
};