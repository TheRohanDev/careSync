import React from "react";
import { View, Text, Pressable } from "react-native";

type MedicationItemProps = {
	name: string;
	dosage: string;
	time: string;
	taken: boolean;
	onPress?: () => void;
};

export default function MedicationItem({
	name,
	dosage,
	time,
	taken,
	onPress,
}: MedicationItemProps) {
	return (
		<Pressable
			onPress={onPress}
			className={`flex-row items-center justify-between rounded-2xl p-4 bg-card border border-border shadow-sm mb-3 transition-all ${
				taken ? "border-success/50 bg-success/5" : ""
			}`}
		>
			<View className="flex-row items-center space-x-4">
				<View
					className={`w-12 h-12 rounded-2xl flex-row items-center justify-center ${
						taken ? "bg-success text-success-foreground" : "bg-primary/10 text-primary"
					}`}
				>
					<View
						className="w-6 h-6 rounded-full"
						style={{
							backgroundColor: taken ? "#34D399" : "#059669",
						}}
					/>
				</View>
				<View>
					<Text className={`text-base font-semibold ${taken ? "text-success" : "text-foreground"}`}>
						{name}
					</Text>
					<Text className="text-xs text-muted-foreground">
						{dosage} • {time}
					</Text>
				</View>
			</View>
			<View
				className={`w-6 h-6 rounded-full flex-row items-center justify-center ${
					taken ? "bg-success text-success-foreground" : "bg-border"
				}`}
			>
				{taken && (
					<View className="w-3 h-3 rounded-full bg-white" />
				)}
			</View>
		</Pressable>
	);
}
