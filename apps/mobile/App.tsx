import React, { useCallback, useState, useEffect } from "react";
import {
  Linking,
  PermissionsAndroid,
  Platform,
  Pressable,
  Text,
  View,
  useColorScheme,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useColorScheme as useNativeWindColorScheme } from "nativewind";
import {
  AlertDialog,
  Host,
  NavigationBar,
  NavigationBarItem,
  RNHostView,
  Text as ComposeText,
  TextButton,
} from "@expo/ui/jetpack-compose";
import OnboardingScreen from "./src/screens/OnboardingScreen";
import HomeScreen from "./src/screens/HomeScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import { Home, Settings } from "lucide-react-native";
import useHardwareBack from "./src/hooks/useHardwareBack";
import {
  checkForUpdates,
  type UpdateCheckResult,
} from "./src/utils/checkUpdate";
import { requestIgnoreBatteryOptimizations } from "./modules/alarm-scheduler";

type Screen = "home" | "settings";
type ThemeMode = "system" | "light" | "dark";

const STORAGE_KEY_NAME = "@caresync/user_name";
const STORAGE_KEY_THEME = "@caresync/theme_mode";

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>("system");
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const [userName, setUserName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [startupUpdate, setStartupUpdate] = useState<UpdateCheckResult | null>(
    null,
  );
  const systemColorScheme = useColorScheme();
  const { setColorScheme } = useNativeWindColorScheme();

  const resolvedTheme: "dark" | "light" =
    themeMode === "system"
      ? systemColorScheme === "dark"
        ? "dark"
        : "light"
      : themeMode;

  useEffect(() => {
    setColorScheme(resolvedTheme);
  }, [resolvedTheme, setColorScheme]);

  const handleThemeModeChange = useCallback((mode: ThemeMode) => {
    setThemeMode(mode);
    AsyncStorage.setItem(STORAGE_KEY_THEME, mode).catch(() => {});
  }, []);

  useEffect(() => {
    if (Platform.OS === "android" && Platform.Version >= 33) {
      PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      )
        .then((granted) => {
          if (!granted) {
            return PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
            );
          }
          return undefined;
        })
        .catch(() => {});
      requestIgnoreBatteryOptimizations();
    }
    checkForUpdates(false).then((res) => {
      if (res?.downloadUrl) setStartupUpdate(res);
    });
  }, []);

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem(STORAGE_KEY_NAME),
      AsyncStorage.getItem(STORAGE_KEY_THEME),
    ])
      .then(([savedName, savedTheme]) => {
        if (savedName) setUserName(savedName);
        if (
          savedTheme === "system" ||
          savedTheme === "light" ||
          savedTheme === "dark"
        ) {
          setThemeMode(savedTheme);
        }
      })
      .finally(() => {
        setLoading(false);
        SplashScreen.hideAsync().catch(() => {});
      });
  }, []);

  const handleOnboardingComplete = useCallback(async (name: string) => {
    await AsyncStorage.setItem(STORAGE_KEY_NAME, name);
    setUserName(name);
  }, []);

  const onHardwareBack = useCallback(() => {
    if (currentScreen !== "home") {
      setCurrentScreen("home");
      return true;
    }
    return false;
  }, [currentScreen]);
  useHardwareBack(onHardwareBack);

  if (loading) {
    return null;
  }

  if (!userName) {
    return (
      <SafeAreaProvider>
        <View
          className={`flex-1 ${resolvedTheme === "dark" ? "dark bg-background" : "bg-background"}`}
        >
          <StatusBar style={resolvedTheme === "dark" ? "light" : "dark"} />
          <OnboardingScreen
            darkMode={resolvedTheme === "dark"}
            onComplete={handleOnboardingComplete}
          />
        </View>
      </SafeAreaProvider>
    );
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case "settings":
        return (
          <SettingsScreen
            darkMode={resolvedTheme === "dark"}
            themeMode={themeMode}
            onThemeModeChange={handleThemeModeChange}
          />
        );
      default:
        return (
          <HomeScreen
            userName={userName}
            darkMode={resolvedTheme === "dark"}
          />
        );
    }
  };

  const renderBottomTab = () => {
    if (Platform.OS === "android") {
      const iconColor = resolvedTheme === "dark" ? "#E2E8F0" : "#1E293B";
      return (
        <Host
          matchContents={{ vertical: true }}
          colorScheme={resolvedTheme}
        >
          <NavigationBar>
            <NavigationBarItem
              selected={currentScreen === "home"}
              onClick={() => setCurrentScreen("home")}
            >
              <NavigationBarItem.Icon>
                <RNHostView matchContents>
                  <Home size={22} color={iconColor} />
                </RNHostView>
              </NavigationBarItem.Icon>
              <NavigationBarItem.Label>
                <ComposeText>Home</ComposeText>
              </NavigationBarItem.Label>
            </NavigationBarItem>
            <NavigationBarItem
              selected={currentScreen === "settings"}
              onClick={() => setCurrentScreen("settings")}
            >
              <NavigationBarItem.Icon>
                <RNHostView matchContents>
                  <Settings size={22} color={iconColor} />
                </RNHostView>
              </NavigationBarItem.Icon>
              <NavigationBarItem.Label>
                <ComposeText>Settings</ComposeText>
              </NavigationBarItem.Label>
            </NavigationBarItem>
          </NavigationBar>
        </Host>
      );
    }

    return (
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
  };

  return (
    <SafeAreaProvider>
      <View
        className={`flex-1 ${resolvedTheme === "dark" ? "dark bg-background" : "bg-background"}`}
      >
        <StatusBar style={resolvedTheme === "dark" ? "light" : "dark"} />
        <SafeAreaView edges={["top"]} className="flex-1">
          {renderScreen()}
        </SafeAreaView>
        {renderBottomTab()}
        {Platform.OS === "android" && startupUpdate && (
          <Host matchContents colorScheme={resolvedTheme}>
            <AlertDialog onDismissRequest={() => setStartupUpdate(null)}>
              <AlertDialog.Title>
                <ComposeText>{startupUpdate.title}</ComposeText>
              </AlertDialog.Title>
              <AlertDialog.Text>
                <ComposeText>{startupUpdate.message}</ComposeText>
              </AlertDialog.Text>
              <AlertDialog.DismissButton>
                <TextButton onClick={() => setStartupUpdate(null)}>
                  <ComposeText>Later</ComposeText>
                </TextButton>
              </AlertDialog.DismissButton>
              <AlertDialog.ConfirmButton>
                <TextButton
                  onClick={() => {
                    const url = startupUpdate.downloadUrl;
                    setStartupUpdate(null);
                    if (url) Linking.openURL(url).catch(() => {});
                  }}
                >
                  <ComposeText>Update now</ComposeText>
                </TextButton>
              </AlertDialog.ConfirmButton>
            </AlertDialog>
          </Host>
        )}
      </View>
    </SafeAreaProvider>
  );
}
