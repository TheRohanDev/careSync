import React, { useState } from "react";
import { View, Text, Pressable, ScrollView, Switch } from "react-native";

export default function SettingsScreen() {
	const [notifications, setNotifications] = useState(true);
	const [darkMode, setDarkMode] = useState(false);

	return (
		<ScrollView className="flex-1 p-6">
			<View className="mb-8">
				<Text className="text-xl font-bold text-foreground mb-4">Settings</Text>
			</View>

			<View className="space-y-4">
				<Pressable className="px-4 py-3 bg-card rounded-xl flex-row items-center justify-between">
					<Text className="text-foreground font-medium">Notifications</Text>
					<Switch
						value={notifications}
						onValueChange={setNotifications}
						trackColor={{ false: "#767676", true: "#22C55E" }}
						thumbColor={notifications ? "#22C55E" : "#F5F5F5"}
					/>
				</Pressable>

				<Pressable className="px-4 py-3 bg-card rounded-xl flex-row items-center justify-between">
					<Text className="text-foreground font-medium">Dark Mode</Text>
					<Switch
						value={darkMode}
						onValueChange={setDarkMode}
						trackColor={{ false: "#767676", true: "#22C55E" }}
						thumbColor={darkMode ? "#22C55E" : "#F5F5F5"}
					/>
				</Pressable>

				<Pressable className="px-4 py-3 bg-card rounded-xl flex-row items-center justify-between">
					<Text className="text-foreground font-medium">Privacy Policy</Text>
					<Text className="text-muted-foreground">View our privacy policy</Text>
				</Pressable>

				<Pressable className="px-4 py-3 bg-card rounded-xl flex-row items-center justify-between">
					<Text className="text-foreground font-medium">Terms of Service</Text>
					<Text className="text-muted-foreground">View our terms of service</Text>
				</Pressable>

				<Pressable className="px-4 py-3 bg-card rounded-xl flex-row items-center justify-between">
					<Text className="text-foreground font-medium">About</Text>
					<Text className="text-muted-foreground">CareSync v0.1.0</Text>
				</Pressable>

				<Pressable className="px-4 py-3 bg-card rounded-xl flex-row items-center justify-between">
					<Text className="text-foreground font-medium">Sign Out</Text>
					<Text className="text-muted-foreground">Log out of your account</Text>
				</Pressable>
			</View>
		</ScrollView>
	);
}
