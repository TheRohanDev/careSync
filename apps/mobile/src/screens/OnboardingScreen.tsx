import React, { useState } from "react";
import { Platform, View, Text, TextInput, Pressable, ScrollView } from "react-native";
import {
  Button as ComposeButton,
  Column as ComposeColumn,
  Host,
  OutlinedTextField,
  RNHostView,
  Spacer as ComposeSpacer,
  Text as ComposeText,
  useNativeState,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";
import { AlarmClock, Pill } from "lucide-react-native";
import { RADIUS, getThemeColors } from "@/constants/theme";

type OnboardingScreenProps = {
  darkMode: boolean;
  onComplete: (name: string) => void;
};

export default function OnboardingScreen({
  darkMode,
  onComplete,
}: OnboardingScreenProps) {
  const [name, setName] = useState("");
  const nativeNameState = useNativeState("");
  const trimmedName = name.trim();
  const canContinue = trimmedName.length > 0;

  const colors = getThemeColors(darkMode);
  const bg = colors.onboardingBg;
  const fg = colors.text;
  const muted = colors.muted;
  const surface = colors.surface;
  const accent = colors.primary;

  if (Platform.OS === "android") {
    return (
      <ScrollView
        style={{ flex: 1, backgroundColor: bg }}
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
      >
        <Host
          matchContents={{ vertical: true }}
          colorScheme={darkMode ? "dark" : "light"}
          seedColor={accent}
        >
          <ComposeColumn modifiers={[fillMaxWidth(), padding(28, 32, 28, 32)]}>
            <RNHostView matchContents>
              <View style={{ alignItems: "center", width: "100%", marginBottom: 28 }}>
                <View
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: 999,
                    backgroundColor: surface,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <AlarmClock size={52} color={fg} />
                  <View style={{ position: "absolute", right: 20, bottom: 20 }}>
                    <Pill size={24} color={muted} />
                  </View>
                </View>
              </View>
            </RNHostView>

            <RNHostView matchContents>
              <View style={{ alignItems: "center", width: "100%" }}>
                <Text
                  style={{
                    fontSize: 26,
                    fontWeight: "700",
                    color: fg,
                    textAlign: "center",
                    lineHeight: 34,
                  }}
                >
                  We take care of{"\n"}your regular medication
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    color: muted,
                    textAlign: "center",
                    lineHeight: 20,
                    marginTop: 12,
                    marginBottom: 24,
                  }}
                >
                  Keep yourself and loved ones safe and never forget to take
                  your meds, supplements and vitamins
                </Text>
              </View>
            </RNHostView>

            <OutlinedTextField
              value={nativeNameState}
              onValueChange={setName}
              singleLine
              modifiers={[fillMaxWidth()]}
            >
              <OutlinedTextField.Label>
                <ComposeText>Your name</ComposeText>
              </OutlinedTextField.Label>
            </OutlinedTextField>

            <ComposeSpacer modifiers={[padding(0, 18, 0, 0)]} />

            <ComposeButton
              enabled={canContinue}
              onClick={() => {
                if (canContinue) onComplete(trimmedName);
              }}
              modifiers={[fillMaxWidth()]}
            >
              <ComposeText>Get Started</ComposeText>
            </ComposeButton>

            <RNHostView matchContents>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "center",
                  marginTop: 24,
                  width: "100%",
                }}
              >
                <View style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: muted, marginHorizontal: 4, opacity: 0.4 }} />
                <View style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: muted, marginHorizontal: 4, opacity: 0.4 }} />
                <View style={{ width: 18, height: 6, borderRadius: 99, backgroundColor: accent, marginHorizontal: 4 }} />
              </View>
            </RNHostView>
          </ComposeColumn>
        </Host>
      </ScrollView>
    );
  }

  return (
    <View className="flex-1 justify-center bg-background px-7">
      <View className="items-center mb-7">
        <View
          style={{
            width: 110,
            height: 110,
            borderRadius: 999,
            backgroundColor: surface,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AlarmClock size={48} color={fg} />
        </View>
      </View>
      <Text className="text-center text-2xl font-bold text-foreground">
        We take care of{"\n"}your regular medication
      </Text>
      <Text className="mt-3 text-center text-sm text-muted-foreground">
        Keep yourself and loved ones safe and never forget to take your meds,
        supplements and vitamins
      </Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Your name"
        placeholderTextColor="#94A3B8"
        className="mt-6 rounded-xl border border-border bg-card px-4 py-3 text-foreground"
      />
      <Pressable
        disabled={!canContinue}
        onPress={() => {
          if (canContinue) onComplete(trimmedName);
        }}
        className={`mt-4 items-center rounded-full py-3.5 ${canContinue ? "bg-foreground" : "bg-muted"}`}
      >
        <Text className="font-semibold text-background">Get Started</Text>
      </Pressable>
    </View>
  );
}
