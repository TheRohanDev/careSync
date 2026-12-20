import React from "react";
import { View, Text, Pressable } from "react-native";

type ButtonProps = {
	children: React.ReactNode;
	onPress?: () => void;
	className?: string;
	variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
	disabled?: boolean;
};

const variantStyles: Record<string, string> = {
	primary:
		"bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary-hover",
	secondary: "bg-secondary text-secondary-foreground",
	outline: "bg-transparent border border-border text-foreground",
	ghost: "bg-transparent text-foreground",
	destructive:
		"bg-destructive text-destructive-foreground hover:bg-destructive/90",
};

export default function Button({
	children,
	onPress,
	className = "",
	variant = "primary",
	disabled = false,
}: ButtonProps) {
	return (
		<Pressable
			onPress={onPress}
			disabled={disabled}
			className={`flex-row items-center justify-center rounded-xl px-5 py-3 font-medium transition-all disabled:opacity-50 ${
				variantStyles[variant]
			} ${disabled ? "opacity-50" : ""} ${className}`}
		>
			{children}
		</Pressable>
	);
}
