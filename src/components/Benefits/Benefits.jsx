import React, { useState, useEffect } from 'react';
import { getBenefitsApi } from '../../api/auth';
import styles from './Benefits.module.css';

const Benefits = () => {
    const [benefits, setBenefits] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadBenefits = async () => {
            try {
                const response = await getBenefitsApi();
                if (response.success) {
                    setBenefits(response.data);
                }
            } catch (error) {
                console.error('Ошибка загрузки преимуществ:', error);
            } finally {
                setLoading(false);
            }
        };
        
        loadBenefits();
    }, []);

    if (loading) {
        return (
            <section className={styles.benefits}>
                <div className={styles.container}>
                    <div className={styles.loading}>Загрузка...</div>
                </div>
            </section>
        );
    }

    return (
        <section className={styles.benefits}>
            <div className={styles.container}>
                <h2 className={styles.title}>
                    Что вы получите после курса
                </h2>
                
                <div className={styles.grid}>
                    {benefits.map((benefit, index) => (
                        <div key={index} className={styles.benefitCard}>
                            <h3 className={styles.benefitTitle}>
                                {benefit.title}
                            </h3>
                            <p className={styles.benefitDescription}>
                                {benefit.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Benefits;