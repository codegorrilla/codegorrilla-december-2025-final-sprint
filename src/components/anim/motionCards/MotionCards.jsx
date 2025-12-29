import styles from "./MotionCards.module.css";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger, InertiaPlugin } from "gsap/all";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, InertiaPlugin);

const MotionCards = () => {
	const cardContentRef = useRef(null);
	const cardWrapperRef = useRef(null);

	useGSAP(
		() => {
			const cardsContainer = cardContentRef.current;
			const cards = cardsContainer.querySelectorAll(".card");

			// initial state: hidden + positioned down, and assign random cw/ccw rotation
			gsap.set(cards, {
				y: "-100vh",
				opacity: 1,
				transformOrigin: "50% 50%",
				rotation: "random(-10, 10)",
			});

			cards.forEach((card) => {
				let lastX = 0;
				let lastY = 0;
				let speedX = 0;
				let speedY = 0;

				// random clockwise or anti-clockwise start rotation between 10 and 25 degrees
				const startRotation =
					(Math.random() > 0.5 ? 1 : -1) * (10 + Math.random() * 15);
				gsap.set(card, { rotation: startRotation });
				card._startRotation = startRotation;

				const onMove = (e) => {
					speedX = e.clientX - lastX;
					speedY = e.clientY - lastY;

					lastX = e.clientX;
					lastY = e.clientY;
				};

				const onEnter = (e) => {
					speedX = 0;
					speedY = 0;
					lastX = e.clientX;
					lastY = e.clientY;
				};

				const onLeave = (e) => {
					gsap.to(card, {
						inertia: {
							x: { velocity: speedX * 30, end: 0 },
							y: { velocity: speedY * 30, end: 0 },
							rotation: { velocity: speedX * 2, end: card._startRotation },
						},
					});
				};

				card.addEventListener("mousemove", onMove);
				card.addEventListener("mouseenter", onEnter);
				card.addEventListener("mouseleave", onLeave);
			});

			// reveal animation on scroll: move up, fade in, and straighten rotation
			gsap.to(cards, {
				y: 0,
				//opacity: 1,
				//rotation: 0,
				duration: 0.8,
				stagger: 0.15,
				ease: "power2.out",
				scrollTrigger: {
					trigger: cardWrapperRef.current,
					start: "40% 100%",
					end: "bottom bottom",
					markers: true,
					scrub: true,
					//pin: true,
					//pinnedContainer: cardWrapperRef,
				},
			});
		},
		{ scope: cardWrapperRef, dependencies: [] },
	);

	return (
		<div
			ref={cardWrapperRef}
			className='flex-center flex-dir-col'>
			<div className='detail'>
				<h1
					className='x-100'
					style={{ textAlign: "center", paddingBottom: "2rem" }}>
					MotionCards
				</h1>
				<p>
					Started career as a web designer, find myself designing and developing
					static website layouts over a period of ten years, providing service
					over a wide range of disciplines.
				</p>
			</div>

			<div
				ref={cardContentRef}
				className='cards flex-center'
				style={{ paddingTop: "200px" }}>
				<div className='card flex-center yellow'></div>
				<div className='card flex-center salmon'></div>
				<div className='card flex-center orange'></div>
				<div className='card flex-center'></div>
			</div>
		</div>
	);
};

export default MotionCards;
