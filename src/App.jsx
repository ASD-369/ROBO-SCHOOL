import React from 'react';
import { useAuth } from './hooks/useAuth';
import AuthPage from './pages/AuthPage/AuthPage';
import HomePage from './pages/HomePage/HomePage';
import styles from './App.module.css';

function App() {
    const { 
        user, 
        isAuthenticated, 
        isLoading, 
        error, 
        login, 
        register, 
        logout 
    } = useAuth();

    return (
        <div className={styles.app}>
            {isAuthenticated ? (
                <HomePage user={user} onLogout={logout} />
            ) : (
                <AuthPage 
                    onLogin={login}
                    onRegister={register}
                    isLoading={isLoading}
                    error={error}
                />
            )}
        </div>
    );
}

export default App;