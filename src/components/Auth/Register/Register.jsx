import React, { useState } from 'react';
import styles from './Register.module.css';

const Register = ({ onSubmit, isLoading, error: serverError }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.name) newErrors.name = 'Имя обязательно';
        else if (formData.name.length < 2) newErrors.name = 'Минимум 2 символа';
        
        if (!formData.email) newErrors.email = 'Email обязателен';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Введите корректный email';
        
        if (!formData.password) newErrors.password = 'Пароль обязателен';
        else if (formData.password.length < 6) newErrors.password = 'Минимум 6 символов';
        
        if (!formData.confirmPassword) newErrors.confirmPassword = 'Подтвердите пароль';
        else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Пароли не совпадают';
        }
        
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
        
        const { confirmPassword, ...submitData } = formData;
        onSubmit(submitData);
    };

    return (
        <div className={styles.register}>
            <h2 className={styles.title}>Регистрация</h2>
            
            {serverError && (
                <div className={styles.serverError}>{serverError}</div>
            )}
            
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.field}>
                    <label className={styles.label}>Имя</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Иван Петров"
                        className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                    />
                    {errors.name && <span className={styles.error}>{errors.name}</span>}
                </div>
                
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
                        placeholder="Минимум 6 символов"
                        className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                    />
                    {errors.password && <span className={styles.error}>{errors.password}</span>}
                </div>
                
                <div className={styles.field}>
                    <label className={styles.label}>Подтверждение</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Повторите пароль"
                        className={`${styles.input} ${errors.confirmPassword ? styles.inputError : ''}`}
                    />
                    {errors.confirmPassword && <span className={styles.error}>{errors.confirmPassword}</span>}
                </div>
                
                <button 
                    type="submit" 
                    className={styles.button}
                    disabled={isLoading}
                >
                    {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
                </button>
            </form>
            
            <div className={styles.hint}>
                <span className={styles.hintItem}>✓ email: existing@example.com - уже существует</span>
                <span className={styles.hintItem}>✓ любой другой email - успешная регистрация</span>
            </div>
        </div>
    );
};

export default Register;