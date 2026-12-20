import React, { useState, useEffect } from "react";
import { View, useColorScheme, BackHandler, Text, Pressable, ScrollView } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useColorScheme as useNativeWindColorScheme } from "nativewind";
import HomeScreen from "./src/screens/HomeScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

type Screen = "home" | "profile" | "settings";

export default function App() {
	const [themeMode, setThemeMode] = useState<"system" | "dark" | "light">("system");
	const [currentScreen, setCurrentScreen] = useState<Screen>("home");
	const systemColorScheme = useColorScheme();
	const { setColorScheme } = useNativeWindColorScheme();

	const resolvedTheme: "dark" | "light" =
		themeMode === "system"
			? systemColorScheme === "light"
				? "light"
				: "dark"
			: themeMode;

	useEffect(() => {
		if (themeMode !== "system") {
			setColorScheme(themeMode);
		}
	}, [themeMode, setColorScheme]);

	useEffect(() => {
		SplashScreen.hideAsync().catch(() => {});
	}, []);

	useEffect(() => {
		const onHardwareBack = () => {
			if (currentScreen !== "home") {
				setCurrentScreen("home");
				return true;
			}
			return false;
		};

		const subscription = BackHandler.addEventListener("hardwareBackPress", onHardwareBack);
		return () => subscription.remove();
	}, [currentScreen]);

	const renderScreen = () => {
		switch (currentScreen) {
			case "profile":
				return <ProfileScreen />;
			case "settings":
				return <SettingsScreen />;
			default:
				return <HomeScreen />;
		}
	};

	const renderBottomTab = () => (
		<View className="flex-row justify-around items-center px-4 py-4 bg-background border-t border-border">
			<Pressable
				onPress={() => setCurrentScreen("home")}
				className={`flex-row items-center space-x-1 ${currentScreen === "home" ? "text-primary" : "text-muted-foreground"}`}
			>
				<View className={`w-4 h-4 rounded-full ${currentScreen === "home" ? "bg-primary" : "bg-muted"}`} />
				<Text className="text-xs font-medium">Home</Text>
			</Pressable>
			<Pressable
				onPress={() => setCurrentScreen("profile")}
				className={`flex-row items-center space-x-1 ${currentScreen === "profile" ? "text-primary" : "text-muted-foreground"}`}
			>
				<View className={`w-4 h-4 rounded-full ${currentScreen === "profile" ? "bg-primary" : "bg-muted"}`} />
				<Text className="text-xs font-medium">Profile</Text>
			</Pressable>
			<Pressable
				onPress={() => setCurrentScreen("settings")}
				className={`flex-row items-center space-x-1 ${currentScreen === "settings" ? "text-primary" : "text-muted-foreground"}`}
			>
				<View className={`w-4 h-4 rounded-full ${currentScreen === "settings" ? "bg-primary" : "bg-muted"}`} />
				<Text className="text-xs font-medium">Settings</Text>
			</Pressable>
		</View>
	);

	return (
		<SafeAreaProvider>
			<View className={`flex-1 ${resolvedTheme === "dark" ? "dark bg-background" : "bg-background"}`}>
				<ScrollView className="flex-1">
					{renderScreen()}
				</ScrollView>
				{renderBottomTab()}
			</View>
		</SafeAreaProvider>
	);
}
