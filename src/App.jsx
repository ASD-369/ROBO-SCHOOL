import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import AuthPage from './pages/AuthPage/AuthPage';
import HomePage from './pages/HomePage/HomePage';
import Profile from './pages/Profile/Profile';
import Navigation from './components/Navigation/Navigation';
import Chat from './components/Chat/Chat';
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

    const [isChatOpen, setIsChatOpen] = useState(true);

    if (!isAuthenticated) {
        return (
            <div className={styles.app}>
                <Routes>
                    <Route path="*" element={
                        <AuthPage 
                            onLogin={login}
                            onRegister={register}
                            isLoading={isLoading}
                            error={error}
                        />
                    } />
                </Routes>
            </div>
        );
    }

    return (
        <div className={styles.app}>
            <Navigation 
                onLogout={logout}
                userName={user?.name || 'Пользователь'}
            />
            <div className={styles.content}>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </div>
            
            <button 
                onClick={() => setIsChatOpen(!isChatOpen)}
                style={{
                    position: 'fixed',
                    bottom: '20px',
                    right: '20px',
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: '#8b7aa9',
                    border: 'none',
                    color: 'white',
                    fontSize: '24px',
                    cursor: 'pointer',
                    zIndex: 999,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                }}
            >
            </button>
            
            {isChatOpen && (
                <Chat userId={user?.userId} userName={user?.name} />
            )}
        </div>
    );
}

export default App;