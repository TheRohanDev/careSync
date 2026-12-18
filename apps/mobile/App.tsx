import React, { useState, useEffect } from "react";
import { View, useColorScheme, BackHandler } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useColorScheme as useNativeWindColorScheme } from "nativewind";

export default function App() {
	const [themeMode, setThemeMode] = useState<"system" | "dark" | "light">("system");
	const systemColorScheme = useColorScheme();
	const { setColorScheme } = useNativeWindColorScheme();

	const resolvedTheme: "dark" | "light" =
		themeMode === "system"
			? systemColorScheme === "light"
				? "light"
				: "dark"
			: themeMode;

	useEffect(() => {
		setColorScheme(themeMode);
	}, [themeMode, setColorScheme]);

	useEffect(() => {
		SplashScreen.hideAsync().catch(() => {});
	}, []);

	useEffect(() => {
		const onHardwareBack = () => {
			return true;
		};

		const subscription = BackHandler.addEventListener("hardwareBackPress", onHardwareBack);
		return () => subscription.remove();
	}, []);

	return (
		<SafeAreaProvider>
			<View className={`flex-1 ${resolvedTheme === "dark" ? "dark bg-background" : "bg-background"}`}>
				<View className="flex-1 items-center justify-center">
					<View className="w-12 h-12 rounded-full bg-primary" />
				</View>
			</View>
		</SafeAreaProvider>
	);
}
