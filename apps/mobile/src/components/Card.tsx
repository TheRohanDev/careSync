import React from "react";
import { View } from "react-native";

type CardProps = {
	children: React.ReactNode;
	className?: string;
	padding?: "none" | "sm" | "md" | "lg";
};

export default function Card({
	children,
	className = "",
	padding = "md",
}: CardProps) {
	const paddingMap = {
		none: "p-0",
		sm: "p-3",
		md: "p-5",
		lg: "p-6",
	};

	return (
		<View
			className={`bg-card rounded-2xl border border-border shadow-sm ${paddingMap[padding]} ${className}`}
		>
			{children}
		</View>
	);
}
