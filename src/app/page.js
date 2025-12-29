"use client";

import VerticalMarquee from "@/components/anim/marquee/VerticalMarquee";
import MotionCards from "@/components/anim/motionCards/MotionCards";

const Home = () => {
	return (
		<main>
			<section className='hero blue flex-start'>
				<VerticalMarquee />
				<h1>Hello from Nextjs 16</h1>
			</section>
			<section
				className='flex-x-center pt-4 purple'
				style={{ overflowY: "hidden" }}>
				<MotionCards />
			</section>
			<section></section>
		</main>
	);
};

export default Home;
