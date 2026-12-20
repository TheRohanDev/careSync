import React from "react";
import { View, Text } from "react-native";

type StatCardProps = {
	label: string;
	value: string;
	iconColor: string;
	trend?: "up" | "down" | "none";
	trendValue?: string;
};

export default function StatCard({
	label,
	value,
	iconColor,
	trend = "none",
	trendValue,
}: StatCardProps) {
	const iconVariantStyles: Record<string, string> = {
		primary: "bg-primary/10 text-primary",
		success: "bg-success/10 text-success",
		warning: "bg-warning/10 text-warning",
		destructive: "bg-destructive/10 text-destructive",
	};

	const trendStyles: Record<string, string> = {
		up: "text-success",
		down: "text-destructive",
		none: "text-muted-foreground",
	};

	const iconVariant = iconVariantStyles[
		iconColor === "success" || iconColor === "warning" || iconColor === "destructive"
			? iconColor
			: "primary"
	];

	return (
		<View className="bg-card rounded-2xl p-5 border border-border shadow-sm">
			<View className={`w-10 h-10 rounded-xl flex-row items-center justify-center mb-4 ${iconVariant}`}>
				<View className="w-6 h-6 rounded-lg" style={{ backgroundColor: iconColor }} />
			</View>
			<Text className="text-2xl font-bold text-foreground">{value}</Text>
			<Text className="text-sm text-muted-foreground mt-1">{label}</Text>
			{trend !== "none" && trendValue && (
				<Text className={`text-xs font-medium mt-2 ${trendStyles[trend]}`}>
					{trend === "up" ? "▲ " : "▼ "}{trendValue}
				</Text>
			)}
		</View>
	);
}
