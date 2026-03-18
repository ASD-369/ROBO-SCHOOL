import React from 'react';
import styles from './HomePage.module.css';

const HomePage = ({ user, onLogout }) => {
    return (
        <div className={styles.homePage}>
            <div className={styles.container}>
                <div className={styles.card}>
                    <h1 className={styles.title}>Добро пожаловать!</h1>
                    
                    <div className={styles.userInfo}>
                        <div className={styles.avatar}>
                            {user.name?.charAt(0) || user.email?.charAt(0)}
                        </div>
                        <div className={styles.details}>
                            <p className={styles.name}>{user.name || 'Пользователь'}</p>
                            <p className={styles.email}>{user.email}</p>
                        </div>
                    </div>
                    
                    <button 
                        className={styles.logoutButton}
                        onClick={onLogout}
                    >
                        Выйти
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HomePage;