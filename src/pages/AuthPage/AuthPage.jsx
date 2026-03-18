import React, { useState } from 'react';
import styles from './AuthPage.module.css';
import Login from '../../components/Auth/Login/Login';
import Register from '../../components/Auth/Register/Register';

const AuthPage = ({ onLogin, onRegister, isLoading, error }) => {
    const [isLoginMode, setIsLoginMode] = useState(true);

    const handleLogin = async (formData) => {
        const result = await onLogin(formData);
        return result;
    };

    const handleRegister = async (formData) => {
        const result = await onRegister(formData);
        return result;
    };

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