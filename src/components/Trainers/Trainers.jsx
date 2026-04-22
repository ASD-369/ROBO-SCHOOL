import React from 'react';
import styles from './Trainers.module.css';

const Trainers = () => {
    const trainers = [
        { id: 1, name: 'Ирина Лайм', photo: '../public/trainers/src/assets/trainers/Irina.jpg', role: 'преподаватель по робототехнике', experience: 'Стаж 8 лет' },
        { id: 2, name: 'Марина Орлова', photo: '../public/trainers/src/assets/trainers/Marina.jpg', role: 'преподаватель по робототехнике', experience: 'Стаж 6 лет' },
        { id: 3, name: 'Максим Петров', photo: '../public/trainers/src/assets/trainers/Maksim.jpg', role: 'преподаватель по робототехнике', experience: 'Стаж 5 лет' },
        { id: 4, name: 'Константин Назаров', photo: '../public/trainers/src/assets/trainers/Kostyu.jpg', role: 'преподаватель по робототехнике', experience: 'Стаж 7 лет' },
        { id: 5, name: 'Лиза Весенняя', photo: '../public/trainers/src/assets/trainers/Marina.jpg', role: 'преподаватель по робототехнике', experience: 'Стаж 4 года' }
    ];

    return (
        <section className={styles.trainers}>
            <div className={styles.container}>
                <h2 className={styles.title}>Профессиональные тренеры</h2>
                <div className={styles.grid}>
                    {trainers.map(trainer => (
                        <div key={trainer.id} className={styles.card}>
                            <div className={styles.photoWrapper}>
                                <img src={trainer.photo} alt={trainer.name} className={styles.photo} />
                            </div>
                            <h3 className={styles.trainerName}>{trainer.name}</h3>
                            <p className={styles.trainerRole}>{trainer.role}</p>
                            <p className={styles.trainerExperience}>{trainer.experience}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Trainers;