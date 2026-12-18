import React from "react";
import { View, Text, Pressable, ScrollView } from "react-native";

export default function ProfileScreen() {
	return (
		<ScrollView className="flex-1 p-6">
			<View className="items-center mb-8">
				<View className="w-24 h-24 rounded-full bg-primary mb-4" />
				<Text className="text-2xl font-bold text-foreground">John Doe</Text>
				<Text className="mt-2 text-muted-foreground">john@example.com</Text>
			</View>

			<View className="space-y-4">
				<Pressable className="px-4 py-3 bg-card rounded-xl flex-row items-center justify-between">
					<View className="flex-row items-center space-x-3">
						<View className="w-8 h-8 rounded-lg bg-primary" />
						<Text className="text-foreground font-medium">Health Records</Text>
					</View>
					<Text className="text-muted-foreground">View your medical history</Text>
				</Pressable>

				<Pressable className="px-4 py-3 bg-card rounded-xl flex-row items-center justify-between">
					<View className="flex-row items-center space-x-3">
						<View className="w-8 h-8 rounded-lg bg-primary" />
						<Text className="text-foreground font-medium">Appointments</Text>
					</View>
					<Text className="text-muted-foreground">Schedule and manage visits</Text>
				</Pressable>

				<Pressable className="px-4 py-3 bg-card rounded-xl flex-row items-center justify-between">
					<View className="flex-row items-center space-x-3">
						<View className="w-8 h-8 rounded-lg bg-primary" />
						<Text className="text-foreground font-medium">Medications</Text>
					</View>
					<Text className="text-muted-foreground">Track your prescriptions</Text>
				</Pressable>

				<Pressable className="px-4 py-3 bg-card rounded-xl flex-row items-center justify-between">
					<View className="flex-row items-center space-x-3">
						<View className="w-8 h-8 rounded-lg bg-primary" />
						<Text className="text-foreground font-medium">Emergency Contact</Text>
					</View>
					<Text className="text-muted-foreground">Add emergency contact info</Text>
				</Pressable>
			</View>
		</ScrollView>
	);
}
