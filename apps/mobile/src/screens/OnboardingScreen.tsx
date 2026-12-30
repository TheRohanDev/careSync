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
import { AlarmClock } from "lucide-react-native";
import { getThemeColors } from "@/constants/theme";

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

  if (Platform.OS === "android") {
    return (
      <ScrollView
        style={{ flex: 1, backgroundColor: colors.onboardingBg }}
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
      >
        <Host
          matchContents={{ vertical: true }}
          colorScheme={darkMode ? "dark" : "light"}
          seedColor={colors.primary}
        >
          <ComposeColumn
            horizontalAlignment="center"
            modifiers={[fillMaxWidth(), padding(28, 32, 28, 32)]}
          >
            <RNHostView matchContents>
              <View
                style={{
                  width: 108,
                  height: 108,
                  borderRadius: 999,
                  backgroundColor: colors.surface,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AlarmClock size={48} color={colors.text} />
              </View>
            </RNHostView>

            <ComposeSpacer modifiers={[padding(0, 28, 0, 0)]} />

            <ComposeText
              style={{ typography: "headlineMedium", textAlign: "center" }}
            >
              We take care of your regular medication
            </ComposeText>

            <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />

            <ComposeText
              style={{ typography: "bodyMedium", textAlign: "center" }}
            >
              Keep yourself and loved ones safe and never forget to take your
              meds, supplements and vitamins.
            </ComposeText>

            <ComposeSpacer modifiers={[padding(0, 28, 0, 0)]} />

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
            backgroundColor: colors.surface,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AlarmClock size={48} color={colors.text} />
        </View>
      </View>
      <Text className="text-center text-2xl font-bold text-foreground">
        We take care of{"\n"}your regular medication
      </Text>
      <Text className="mt-3 text-center text-sm text-muted-foreground">
        Keep yourself and loved ones safe and never forget to take your meds,
        supplements and vitamins.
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
