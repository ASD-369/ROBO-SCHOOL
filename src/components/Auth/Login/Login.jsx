import React, { useState } from 'react';
import styles from './Login.module.css';

const Login = ({ onSubmit, isLoading, error: serverError }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.email) newErrors.email = 'Email обязателен';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Введите корректный email';
        
        if (!formData.password) newErrors.password = 'Пароль обязателен';
        else if (formData.password.length < 6) newErrors.password = 'Пароль должен быть не менее 6 символов';
        
        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validateForm();
        
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        
        onSubmit(formData);
    };

    return (
        <div className={styles.login}>
            <h2 className={styles.title}>Вход в аккаунт</h2>
            
            {serverError && (
                <div className={styles.serverError}>{serverError}</div>
            )}
            
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.field}>
                    <label className={styles.label}>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@mail.com"
                        className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                    />
                    {errors.email && <span className={styles.error}>{errors.email}</span>}
                </div>
                
                <div className={styles.field}>
                    <label className={styles.label}>Пароль</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="••••••"
                        className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                    />
                    {errors.password && <span className={styles.error}>{errors.password}</span>}
                </div>
                
                <button 
                    type="submit" 
                    className={styles.button}
                    disabled={isLoading}
                >
                    {isLoading ? 'Вход...' : 'Войти'}
                </button>
            </form>
            
            <div className={styles.hint}>
                Подсказка: используйте любой email и пароль 123456
            </div>
        </div>
    );
};

export default Login;