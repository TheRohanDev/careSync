import React, { useCallback, useState, useEffect } from "react";
import { Pressable, Text, View, useColorScheme } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useColorScheme as useNativeWindColorScheme } from "nativewind";
import HomeScreen from "./src/screens/HomeScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import { Home, User, Settings } from "lucide-react-native";
import useHardwareBack from "./src/hooks/useHardwareBack";

type Screen = "home" | "profile" | "settings";

export default function App() {
  const [themeMode, setThemeMode] = useState<"system" | "dark" | "light">(
    "system",
  );
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const systemColorScheme = useColorScheme();
  const { setColorScheme } = useNativeWindColorScheme();

  const resolvedTheme: "dark" | "light" =
    themeMode === "system"
      ? systemColorScheme === "dark"
        ? "dark"
        : "light"
      : themeMode;

  useEffect(() => {
    if (themeMode !== "system") {
      setColorScheme(themeMode);
    }
  }, [themeMode, setColorScheme]);

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  const onHardwareBack = useCallback(() => {
    if (currentScreen !== "home") {
      setCurrentScreen("home");
      return true;
    }
    return false;
  }, [currentScreen]);
  useHardwareBack(onHardwareBack);

  const renderScreen = () => {
    switch (currentScreen) {
      case "profile":
        return <ProfileScreen />;
      case "settings":
        return (
          <SettingsScreen
            darkMode={resolvedTheme === "dark"}
            onDarkModeChange={(enabled) =>
              setThemeMode(enabled ? "dark" : "light")
            }
          />
        );
      default:
        return <HomeScreen />;
    }
  };

  const renderBottomTab = () => (
    <View className="flex-row items-center justify-around border-t border-border bg-background px-4 py-3">
      <Pressable
        onPress={() => setCurrentScreen("home")}
        accessibilityRole="tab"
        accessibilityState={{ selected: currentScreen === "home" }}
        className="min-w-16 items-center py-1"
      >
        <Home
          className={`h-5 w-5 ${currentScreen === "home" ? "text-primary" : "text-muted-foreground"}`}
        />
        <Text
          className={`mt-1 text-xs font-medium ${currentScreen === "home" ? "text-primary" : "text-muted-foreground"}`}
        >
          Home
        </Text>
      </Pressable>
      <Pressable
        onPress={() => setCurrentScreen("profile")}
        accessibilityRole="tab"
        accessibilityState={{ selected: currentScreen === "profile" }}
        className="min-w-16 items-center py-1"
      >
        <User
          className={`h-5 w-5 ${currentScreen === "profile" ? "text-primary" : "text-muted-foreground"}`}
        />
        <Text
          className={`mt-1 text-xs font-medium ${currentScreen === "profile" ? "text-primary" : "text-muted-foreground"}`}
        >
          Profile
        </Text>
      </Pressable>
      <Pressable
        onPress={() => setCurrentScreen("settings")}
        accessibilityRole="tab"
        accessibilityState={{ selected: currentScreen === "settings" }}
        className="min-w-16 items-center py-1"
      >
        <Settings
          className={`h-5 w-5 ${currentScreen === "settings" ? "text-primary" : "text-muted-foreground"}`}
        />
        <Text
          className={`mt-1 text-xs font-medium ${currentScreen === "settings" ? "text-primary" : "text-muted-foreground"}`}
        >
          Settings
        </Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaProvider>
      <View
        className={`flex-1 ${resolvedTheme === "dark" ? "dark bg-background" : "bg-background"}`}
      >
        <StatusBar style={resolvedTheme === "dark" ? "light" : "dark"} />
        <View className="flex-1">{renderScreen()}</View>
        {renderBottomTab()}
      </View>
    </SafeAreaProvider>
  );
}
