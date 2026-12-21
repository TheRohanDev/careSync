import React, { useState } from "react";
import {
  Platform,
  View,
  Text,
  Pressable,
  ScrollView,
  Switch,
} from "react-native";
import {
  Card as ComposeCard,
  Column as ComposeColumn,
  HorizontalDivider,
  Host,
  ListItem as ComposeListItem,
  Spacer as ComposeSpacer,
  Switch as ComposeSwitch,
  Text as ComposeText,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";
import {
  Bell,
  ChevronRight,
  HelpCircle,
  LockKeyhole,
  Moon,
} from "lucide-react-native";
import Card from "@/components/Card";
import SectionHeader from "@/components/SectionHeader";

type SettingsScreenProps = {
  darkMode: boolean;
  onDarkModeChange: (enabled: boolean) => void;
};

export default function SettingsScreen({
  darkMode,
  onDarkModeChange,
}: SettingsScreenProps) {
  const [notifications, setNotifications] = useState(true);

  if (Platform.OS === "android") {
    return (
      <ScrollView className="flex-1 bg-background">
        <Host
          matchContents={{ vertical: true }}
          colorScheme={darkMode ? "dark" : "light"}
        >
          <ComposeColumn modifiers={[fillMaxWidth(), padding(20, 24, 20, 28)]}>
            <ComposeText style={{ typography: "headlineMedium" }}>
              Settings
            </ComposeText>
            <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />

            <ComposeText style={{ typography: "titleMedium" }}>
              Preferences
            </ComposeText>
            <ComposeText style={{ typography: "bodySmall" }}>
              Make CareSync work the way you do
            </ComposeText>
            <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />

            <ComposeCard modifiers={[fillMaxWidth()]}>
              <ComposeColumn modifiers={[fillMaxWidth()]}>
                <ComposeListItem modifiers={[fillMaxWidth()]}>
                  <ComposeListItem.HeadlineContent>
                    <ComposeText style={{ typography: "titleSmall" }}>
                      Notifications
                    </ComposeText>
                  </ComposeListItem.HeadlineContent>
                  <ComposeListItem.SupportingContent>
                    <ComposeText style={{ typography: "bodySmall" }}>
                      Medication and appointment reminders
                    </ComposeText>
                  </ComposeListItem.SupportingContent>
                  <ComposeListItem.TrailingContent>
                    <ComposeSwitch
                      value={notifications}
                      onCheckedChange={setNotifications}
                    />
                  </ComposeListItem.TrailingContent>
                </ComposeListItem>
                <HorizontalDivider modifiers={[padding(16, 0, 16, 0)]} />
                <ComposeListItem modifiers={[fillMaxWidth()]}>
                  <ComposeListItem.HeadlineContent>
                    <ComposeText style={{ typography: "titleSmall" }}>
                      Dark mode
                    </ComposeText>
                  </ComposeListItem.HeadlineContent>
                  <ComposeListItem.SupportingContent>
                    <ComposeText style={{ typography: "bodySmall" }}>
                      Use a darker appearance
                    </ComposeText>
                  </ComposeListItem.SupportingContent>
                  <ComposeListItem.TrailingContent>
                    <ComposeSwitch
                      value={darkMode}
                      onCheckedChange={onDarkModeChange}
                    />
                  </ComposeListItem.TrailingContent>
                </ComposeListItem>
              </ComposeColumn>
            </ComposeCard>

            <ComposeSpacer modifiers={[padding(0, 16, 0, 0)]} />

            <ComposeText style={{ typography: "titleMedium" }}>
              Support & privacy
            </ComposeText>
            <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />

            <ComposeCard modifiers={[fillMaxWidth()]}>
              <ComposeColumn modifiers={[fillMaxWidth()]}>
                <ComposeListItem modifiers={[fillMaxWidth()]}>
                  <ComposeListItem.HeadlineContent>
                    <ComposeText style={{ typography: "titleSmall" }}>
                      Privacy policy
                    </ComposeText>
                  </ComposeListItem.HeadlineContent>
                  <ComposeListItem.SupportingContent>
                    <ComposeText style={{ typography: "bodySmall" }}>
                      How we protect your information
                    </ComposeText>
                  </ComposeListItem.SupportingContent>
                </ComposeListItem>
                <HorizontalDivider modifiers={[padding(16, 0, 16, 0)]} />
                <ComposeListItem modifiers={[fillMaxWidth()]}>
                  <ComposeListItem.HeadlineContent>
                    <ComposeText style={{ typography: "titleSmall" }}>
                      Help & support
                    </ComposeText>
                  </ComposeListItem.HeadlineContent>
                  <ComposeListItem.SupportingContent>
                    <ComposeText style={{ typography: "bodySmall" }}>
                      Get help with CareSync
                    </ComposeText>
                  </ComposeListItem.SupportingContent>
                </ComposeListItem>
              </ComposeColumn>
            </ComposeCard>

            <ComposeSpacer modifiers={[padding(0, 16, 0, 0)]} />
            <ComposeText style={{ typography: "labelSmall" }}>
              CareSync · Version 0.2.0
            </ComposeText>
          </ComposeColumn>
        </Host>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      className="flex-1"
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingTop: 24,
        paddingBottom: 28,
      }}
    >
      <Text className="mb-5 text-2xl font-bold text-foreground">Settings</Text>

      <SectionHeader
        title="Preferences"
        subtitle="Make CareSync work the way you do"
        className="mb-4"
      />
      <Card padding="none" className="mb-7 overflow-hidden">
        <View className="flex-row items-center p-4">
          <View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Bell className="h-5 w-5 text-primary" />
          </View>
          <View className="flex-1">
            <Text className="font-semibold text-foreground">Notifications</Text>
            <Text className="mt-1 text-xs text-muted-foreground">
              Medication and appointment reminders
            </Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: "#CBD5E1", true: "#059669" }}
            thumbColor="#FFFFFF"
          />
        </View>
        <View className="mx-4 h-px bg-border" />
        <View className="flex-row items-center p-4">
          <View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10">
            <Moon className="h-5 w-5 text-indigo-600" />
          </View>
          <View className="flex-1">
            <Text className="font-semibold text-foreground">Dark mode</Text>
            <Text className="mt-1 text-xs text-muted-foreground">
              Use a darker appearance
            </Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={onDarkModeChange}
            trackColor={{ false: "#CBD5E1", true: "#059669" }}
            thumbColor="#FFFFFF"
          />
        </View>
      </Card>

      <SectionHeader title="Support & privacy" className="mb-4" />
      <Card padding="none" className="overflow-hidden">
        {[
          {
            title: "Privacy policy",
            detail: "How we protect your information",
            icon: LockKeyhole,
          },
          {
            title: "Help & support",
            detail: "Get help with CareSync",
            icon: HelpCircle,
          },
        ].map(({ title, detail, icon: Icon }, index) => (
          <React.Fragment key={title}>
            <Pressable className="flex-row items-center p-4">
              <View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-secondary">
                <Icon className="h-5 w-5 text-muted-foreground" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-foreground">{title}</Text>
                <Text className="mt-1 text-xs text-muted-foreground">
                  {detail}
                </Text>
              </View>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </Pressable>
            {index === 0 && <View className="mx-4 h-px bg-border" />}
          </React.Fragment>
        ))}
      </Card>
      <Text className="mt-6 text-center text-xs text-muted-foreground">
        CareSync · Version 0.2.0
      </Text>
    </ScrollView>
  );
}
