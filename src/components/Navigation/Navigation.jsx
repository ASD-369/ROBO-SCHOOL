import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Navigation.module.css';

const Navigation = ({ onLogout, userName }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        onLogout();
        navigate('/');
    };

    return (
        <div className={styles.navigation}>
            <div className={styles.tabs}>
                <Link to="/" className={styles.tab}>
                    <span className={styles.icon}></span>
                    <span>Главная</span>
                </Link>
                <Link to="/profile" className={styles.tab}>
                    <span className={styles.icon}></span>
                    <span>Профиль</span>
                </Link>
            </div>
            
            <div className={styles.userInfo}>
                <span className={styles.userName}>{userName}</span>
                <button className={styles.logoutButton} onClick={handleLogout}>
                    Выйти
                </button>
            </div>
        </div>
    );
};

export default Navigation;