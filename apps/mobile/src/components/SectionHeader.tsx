import React from "react";
import { View, Text } from "react-native";

type SectionHeaderProps = {
	title: string;
	subtitle?: string;
	className?: string;
};

export default function SectionHeader({
	title,
	subtitle,
	className = "",
}: SectionHeaderProps) {
	return (
		<View className={`mb-6 ${className}`}>
			<View className="flex-row items-center space-x-2">
				<View className="w-1.5 h-4 rounded-full bg-primary" />
				<Text className="text-lg font-semibold text-foreground">{title}</Text>
			</View>
			{subtitle && (
				<Text className="text-sm text-muted-foreground mt-1">{subtitle}</Text>
			)}
		</View>
	);
}
