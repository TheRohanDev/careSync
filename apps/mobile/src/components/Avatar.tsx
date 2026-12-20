import React from "react";
import { View, Text } from "react-native";

type AvatarProps = {
	src?: string;
	name?: string;
	size?: "sm" | "md" | "lg" | "xl";
	className?: string;
};

const sizeMap: Record<string, { w: string; h: string; text: string }> = {
	sm: { w: "w-8", h: "h-8", text: "text-xs" },
	md: { w: "w-12", h: "h-12", text: "text-sm" },
	lg: { w: "w-16", h: "h-16", text: "text-base" },
	xl: { w: "w-24", h: "h-24", text: "text-2xl" },
};

export default function Avatar({
	src,
	name,
	size = "md",
	className = "",
}: AvatarProps) {
	const { w, h, text } = sizeMap[size];
	const initials = name
		? name
				.split(" ")
				.map((n) => n[0])
				.join("")
				.toUpperCase()
				.slice(0, 2)
		: "?";

	return (
		<View
			className={`flex-row items-center justify-center ${w} ${h} rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-primary-hover text-primary-foreground ${text} font-bold shadow-sm ${className}`}
		>
			{initials}
		</View>
	);
}
