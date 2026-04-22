import React, { useState } from "react";
import "./photo.css";

const Hero = () => {
	const [show, setShow] = useState(false);

	const handleClick = () => {
		console.log("Ты записался на курс");
		setShow(true);
	};

	return (
		<section className="hero-section">
			<div className="hero-grid">
				<div className="hero-content">
					<h1 className="hero-title">
						ROBO SCHOOL
					</h1>
					<p className="hero-description">
						Курсы повышения квалификации по робототехнике
						<br />
						для подготовки новичков школы
					</p>
					<button onClick={handleClick} className="btn-course">
						Записаться на курс!
					</button>
				</div>

				<div className="hero-image">
					<div className="div-photo-header">
						<img
							className="image-header-hero"
							src="../src/assets/Group_211.png"
							alt="Логотип Robo School"
						/>
					</div>
				</div>
			</div>

			{show && (
				<div className="modal-overlay" onClick={() => setShow(false)}>
					<div
						className="modal-content"
						onClick={(e) => e.stopPropagation()}
					>
						<button
							className="modal-close"
							onClick={() => setShow(false)}
						>
							×
						</button>

						<h3>Запись на курс</h3>
						<p>Номер телефона</p>
						<form
							onSubmit={(e) => {
								e.preventDefault();
								alert("Форма отправлена!");
								setShow(false);
							}}
						>
							<input
								type="text"
								placeholder="+7 (___) ___-__-__"
								required
							/>
							<button type="submit">Отправить</button>
						</form>
					</div>
				</div>
			)}
		</section>
	);
};

export default Hero;