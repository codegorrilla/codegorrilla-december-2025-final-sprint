import localFont from "next/font/local";

export const gorrillaFont = localFont({
	src: "./Satoshi-Variable.woff2",
	style: "normal",
	variable: "--gorrilla-font",
	display: "swap",
	axes: ["wght"],
});
