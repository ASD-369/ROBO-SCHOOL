import React from "react";
import Header from "../../components/Header/Header";
import Stats from "../../components/Stats/Stats";
import Benefits from "../../components/Benefits/Benefits";
import Trainers from "../../components/Trainers/Trainers";
import Footer from "../../components/Footer/Footer";
import styles from "./HomePage.module.css";

const HomePage = ({ user }) => {
	return (
		<div className={styles.homePage}>
			<Header />
			<Stats />
			<Benefits />
			<Trainers />
			<Footer />
		</div>
	);
};

export default HomePage;
