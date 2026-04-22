import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './AuthPage.module.css';
import Login from '../../components/Auth/Login/Login';
import Register from '../../components/Auth/Register/Register';
import VerifyPage from '../VerifyPage/VerifyPage';

const AuthPage = ({ onLogin, onRegister, isLoading, error }) => {
    const navigate = useNavigate();
    const [isLoginMode, setIsLoginMode] = useState(true);
    const [showVerify, setShowVerify] = useState(false);
    const [tempUser, setTempUser] = useState(null);

    const handleLogin = async (formData) => {
        const result = await onLogin(formData);
        if (result.success) {
            navigate('/');
        }
        return result;
    };

    const handleRegister = async (formData) => {
        setTempUser(formData);
        setShowVerify(true);
        return { success: true };
    };

    const handleVerify = async () => {
        await onRegister(tempUser);
        setShowVerify(false);
        setTempUser(null);
        navigate('/');
    };

    const handleBackToRegister = () => {
        setShowVerify(false);
        setTempUser(null);
    };

    if (showVerify) {
        return (
            <VerifyPage 
                email={tempUser?.email}
                onVerify={handleVerify}
                onBack={handleBackToRegister}
            />
        );
    }

    return (
        <div className={styles.authPage}>
            <div className={styles.container}>
                <div className={styles.card}>
                    <div className={styles.tabs}>
                        <button
                            className={`${styles.tab} ${isLoginMode ? styles.activeTab : ''}`}
                            onClick={() => setIsLoginMode(true)}
                        >
                            Вход
                        </button>
                        <button
                            className={`${styles.tab} ${!isLoginMode ? styles.activeTab : ''}`}
                            onClick={() => setIsLoginMode(false)}
                        >
                            Регистрация
                        </button>
                    </div>
                    
                    <div className={styles.content}>
                        {isLoginMode ? (
                            <Login 
                                onSubmit={handleLogin}
                                isLoading={isLoading}
                                error={error}
                            />
                        ) : (
                            <Register 
                                onSubmit={handleRegister}
                                isLoading={isLoading}
                                error={error}
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;