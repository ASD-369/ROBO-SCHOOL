import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
	return (
		<footer className={styles.footer}>
			<div className={styles.container}>
				<div className={styles.logo}>
					ROBO SCHOOL
				</div>
				
				<div className={styles.copyright}>
					© {new Date().getFullYear()} ROBO SCHOOL
				</div>
				
				<a href="tel:+78000000000" className={styles.phone}>
					+7 800 000 00 00
				</a>
			</div>
		</footer>
	);
};

export default Footer;