import React from "react";
import { View, Text, Pressable } from "react-native";

export default function HomeScreen() {
	return (
		<View className="flex-1 items-center justify-center p-6">
			<View className="w-24 h-24 rounded-2xl bg-primary mb-8" />
			<Text className="text-3xl font-bold text-foreground">CareSync</Text>
			<Text className="mt-4 text-muted-foreground text-center">
				Simple health and wellness companion
			</Text>
			<Pressable className="mt-8 px-6 py-3 bg-primary rounded-lg">
				<Text className="text-white font-medium">Get Started</Text>
			</Pressable>
		</View>
	);
}
