import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import { useAuth } from '../../hooks/useAuth';
import styles from './Profile.module.css';

const Profile = () => {
    const { user, updateProfile, stats } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        city: user?.city || ''
    });
    const [isSaving, setIsSaving] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        
        const result = await updateProfile(formData);
        if (result.success) {
            setIsEditing(false);
        }
        
        setIsSaving(false);
    };

    return (
        <div className={styles.profilePage}>
            <Header />
            
            <div className={styles.container}>
                <div className={styles.breadcrumbs}>
                    <Link to="/">Главная</Link>
                    <span>/</span>
                    <span>Профиль</span>
                </div>
                
                <div className={styles.card}>
                    <div className={styles.header}>
                        <div className={styles.avatar}>
                            {formData.name?.charAt(0).toUpperCase() || '?'}
                        </div>
                        <h1 className={styles.name}>{formData.name}</h1>
                        <p className={styles.email}>{formData.email}</p>
                        
                        {stats && (
                            <div className={styles.stats}>
                                <div className={styles.statItem}>
                                    <span className={styles.statValue}>{stats.courses}</span>
                                    <span className={styles.statLabel}>Курсов</span>
                                </div>
                                <div className={styles.statItem}>
                                    <span className={styles.statValue}>{stats.hours}</span>
                                    <span className={styles.statLabel}>Часов</span>
                                </div>
                                <div className={styles.statItem}>
                                    <span className={styles.statValue}>{stats.certificates}</span>
                                    <span className={styles.statLabel}>Сертификатов</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {!isEditing ? (
                        <>
                            <div className={styles.info}>
                                <div className={styles.infoRow}>
                                    <span className={styles.label}>Телефон:</span>
                                    <span className={styles.value}>{formData.phone || 'Не указан'}</span>
                                </div>
                                <div className={styles.infoRow}>
                                    <span className={styles.label}>Город:</span>
                                    <span className={styles.value}>{formData.city || 'Не указан'}</span>
                                </div>
                            </div>
                            
                            <button 
                                className={styles.editBtn}
                                onClick={() => setIsEditing(true)}
                            >
                                Редактировать
                            </button>
                        </>
                    ) : (
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.field}>
                                <label>Имя</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className={styles.field}>
                                <label>Email</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    disabled
                                />
                                <small>Email нельзя изменить</small>
                            </div>

                            <div className={styles.field}>
                                <label>Телефон</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+7 (999) 123-45-67"
                                />
                            </div>

                            <div className={styles.field}>
                                <label>Город</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    placeholder="Москва"
                                />
                            </div>

                            <div className={styles.buttons}>
                                <button 
                                    type="submit" 
                                    className={styles.saveBtn}
                                    disabled={isSaving}
                                >
                                    {isSaving ? 'Сохранение...' : 'Сохранить'}
                                </button>
                                <button 
                                    type="button" 
                                    className={styles.cancelBtn}
                                    onClick={() => setIsEditing(false)}
                                >
                                    Отмена
                                </button>
                            </div>
                        </form>
                    )}
                    
                    {stats?.achievements && (
                        <div className={styles.achievements}>
                            <h3 className={styles.detailTitle}>Достижения</h3>
                            <div className={styles.achievementsList}>
                                {stats.achievements.map((item, index) => (
                                    <div key={index} className={styles.achievementItem}>
                                        <div className={styles.achievementIcon}>{item.icon}</div>
                                        <div className={styles.achievementInfo}>
                                            <div className={styles.achievementTitle}>{item.title}</div>
                                            <div className={styles.achievementDate}>{item.date}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            
            <Footer />
        </div>
    );
};

export default Profile;