import { useState } from 'react';
import { loginApi, registerApi, updateProfileApi, getUserStatsApi } from '../api/auth';

export const useAuth = () => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [stats, setStats] = useState(null);

    const login = async (formData) => {
        setIsLoading(true);
        setError('');
        
        try {
            const response = await loginApi(formData);
            setUser(response);
            setIsAuthenticated(true);
            
            const statsResponse = await getUserStatsApi(response.userId);
            if (statsResponse.success) {
                setStats(statsResponse.data);
            }
            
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
            
            const statsResponse = await getUserStatsApi(response.userId);
            if (statsResponse.success) {
                setStats(statsResponse.data);
            }
            
            return { success: true };
        } catch (err) {
            setError(err.message || 'Ошибка при регистрации');
            return { success: false, error: err.message };
        } finally {
            setIsLoading(false);
        }
    };

    const updateProfile = async (profileData) => {
        setIsLoading(true);
        setError('');
        
        try {
            const response = await updateProfileApi(profileData);
            if (response.success) {
                setUser(prev => ({ ...prev, ...profileData }));
                return { success: true };
            }
        } catch (err) {
            setError(err.message || 'Ошибка при обновлении профиля');
            return { success: false, error: err.message };
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        setError('');
        setStats(null);
    };

    return {
        user,
        isAuthenticated,
        isLoading,
        error,
        stats,
        login,
        register,
        updateProfile,
        logout
    };
};