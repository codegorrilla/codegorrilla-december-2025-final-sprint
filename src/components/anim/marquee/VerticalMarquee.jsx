"use client";

import styles from "./VerticalMarquee.module.css";

const VerticalMarquee = () => {
	return (
		<div className={styles["marquee-v_container"]}>
			<div className={styles["marquee-v_content"]}>
				<div>
					code.gorrilla code.gorrilla code.gorrilla code.gorrilla code.gorrilla
					code.gorrilla code.gorrilla code.gorrilla code.gorrilla code.gorrilla
					code.gorrilla code.gorrilla
				</div>
			</div>
		</div>
	);
};

export default VerticalMarquee;
