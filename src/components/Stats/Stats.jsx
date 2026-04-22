import React, { useState, useEffect } from 'react';
import { getStatsApi } from '../../api/auth';
import styles from './Stats.module.css';

const Stats = () => {
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadStats = async () => {
            try {
                const response = await getStatsApi();
                if (response.success) {
                    setStats(response.data);
                }
            } catch (error) {
                console.error('Ошибка загрузки статистики:', error);
            } finally {
                setLoading(false);
            }
        };
        
        loadStats();
    }, []);

    if (loading) {
        return (
            <section className={styles.stats}>
                <div className={styles.container}>
                    <div className={styles.loading}>Загрузка статистики...</div>
                </div>
            </section>
        );
    }

    return (
        <section className={styles.stats}>
            <div className={styles.container}>
                <div className={styles.description}>
                    <strong>Robo School</strong> - учреждение для формирования кадрового 
                    педагогического резерва в сфере робототехники и программирования
                </div>
                
                <div className={styles.grid}>
                    {stats.map((stat, index) => (
                        <div key={index} className={styles.statCard}>
                            <div className={styles.statNumber}>
                                {stat.number}
                            </div>
                            <div className={styles.statLabel}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;