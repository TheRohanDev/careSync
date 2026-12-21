import React, { useState } from "react";
import { Platform, View, Text, TextInput, Pressable, ScrollView } from "react-native";
import {
  Button as ComposeButton,
  Card as ComposeCard,
  Column as ComposeColumn,
  Host,
  OutlinedTextField,
  Spacer as ComposeSpacer,
  Text as ComposeText,
  useNativeState,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";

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

  if (Platform.OS === "android") {
    return (
      <ScrollView className="flex-1 bg-background" contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}>
        <Host
          matchContents={{ vertical: true }}
          colorScheme={darkMode ? "dark" : "light"}
        >
          <ComposeColumn modifiers={[fillMaxWidth(), padding(24, 24, 24, 24)]}>
            <ComposeText style={{ typography: "headlineLarge" }}>
              Welcome to CareSync
            </ComposeText>
            <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />
            <ComposeText style={{ typography: "bodyLarge" }}>
              Let's set up your health companion. Enter your name to get started.
            </ComposeText>

            <ComposeSpacer modifiers={[padding(0, 24, 0, 0)]} />

            <ComposeCard modifiers={[fillMaxWidth()]}>
              <ComposeColumn modifiers={[fillMaxWidth(), padding(20, 20, 20, 20)]}>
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

                <ComposeSpacer modifiers={[padding(0, 16, 0, 0)]} />

                <ComposeButton
                  enabled={canContinue}
                  onClick={() => {
                    if (canContinue) {
                      onComplete(trimmedName);
                    }
                  }}
                  modifiers={[fillMaxWidth()]}
                >
                  <ComposeText>Get Started</ComposeText>
                </ComposeButton>
              </ComposeColumn>
            </ComposeCard>
          </ComposeColumn>
        </Host>
      </ScrollView>
    );
  }

  return (
    <View className="flex-1 justify-center bg-background px-6">
      <Text className="text-3xl font-bold text-foreground">
        Welcome to CareSync
      </Text>
      <Text className="mt-2 text-base text-muted-foreground">
        Let's set up your health companion. Enter your name to get started.
      </Text>

      <View className="mt-6 rounded-2xl border border-border bg-card p-5">
        <Text className="mb-2 text-sm font-medium text-foreground">
          Your name
        </Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
          placeholderTextColor="#94A3B8"
          className="rounded-xl border border-border bg-background px-4 py-3 text-foreground"
        />
        <Pressable
          disabled={!canContinue}
          onPress={() => {
            if (canContinue) {
              onComplete(trimmedName);
            }
          }}
          className={`mt-4 items-center rounded-xl py-3.5 ${canContinue ? "bg-primary" : "bg-muted"}`}
        >
          <Text className="font-semibold text-primary-foreground">
            Get Started
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
