import React from "react";
import { Platform, View, Text, Pressable, ScrollView } from "react-native";
import {
  Card as ComposeCard,
  Column as ComposeColumn,
  HorizontalDivider,
  Host,
  ListItem as ComposeListItem,
  Spacer as ComposeSpacer,
  Text as ComposeText,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";
import {
  Activity,
  CalendarDays,
  ChevronRight,
  HeartPulse,
  Shield,
  UserRound,
} from "lucide-react-native";
import Card from "@/components/Card";
import SectionHeader from "@/components/SectionHeader";

const profileLinks = [
  {
    title: "Health records",
    description: "Your medical history and reports",
    icon: HeartPulse,
    color: "text-primary",
    background: "bg-primary/10",
  },
  {
    title: "Appointments",
    description: "Upcoming visits and past appointments",
    icon: CalendarDays,
    color: "text-amber-600",
    background: "bg-amber-500/10",
  },
  {
    title: "Medications",
    description: "Manage your prescriptions",
    icon: Activity,
    color: "text-blue-600",
    background: "bg-blue-500/10",
  },
  {
    title: "Emergency contact",
    description: "Keep important contacts close",
    icon: Shield,
    color: "text-rose-600",
    background: "bg-rose-500/10",
  },
];

export default function ProfileScreen() {
  if (Platform.OS === "android") {
    return (
      <ScrollView className="flex-1 bg-background">
        <Host matchContents={{ vertical: true }}>
          <ComposeColumn modifiers={[fillMaxWidth(), padding(20, 24, 20, 28)]}>
            <ComposeText style={{ typography: "headlineMedium" }}>
              Your profile
            </ComposeText>
            <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />

            <ComposeCard modifiers={[fillMaxWidth()]}>
              <ComposeColumn modifiers={[fillMaxWidth(), padding(20, 20, 20, 20)]}>
                <ComposeText style={{ typography: "titleLarge" }}>
                  John Doe
                </ComposeText>
                <ComposeSpacer modifiers={[padding(0, 2, 0, 0)]} />
                <ComposeText style={{ typography: "bodyMedium" }}>
                  john@example.com
                </ComposeText>
              </ComposeColumn>
            </ComposeCard>

            <ComposeSpacer modifiers={[padding(0, 16, 0, 0)]} />

            <ComposeText style={{ typography: "titleMedium" }}>
              Your health
            </ComposeText>
            <ComposeText style={{ typography: "bodySmall" }}>
              Quick access to your personal health information
            </ComposeText>
            <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />

            <ComposeCard modifiers={[fillMaxWidth()]}>
              <ComposeColumn modifiers={[fillMaxWidth()]}>
                {profileLinks.map(({ title, description }, index) => (
                  <React.Fragment key={title}>
                    <ComposeListItem modifiers={[fillMaxWidth()]}>
                      <ComposeListItem.HeadlineContent>
                        <ComposeText style={{ typography: "titleSmall" }}>
                          {title}
                        </ComposeText>
                      </ComposeListItem.HeadlineContent>
                      <ComposeListItem.SupportingContent>
                        <ComposeText style={{ typography: "bodySmall" }}>
                          {description}
                        </ComposeText>
                      </ComposeListItem.SupportingContent>
                    </ComposeListItem>
                    {index < profileLinks.length - 1 && (
                      <HorizontalDivider
                        modifiers={[padding(16, 0, 16, 0)]}
                      />
                    )}
                  </React.Fragment>
                ))}
              </ComposeColumn>
            </ComposeCard>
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
      <Text className="mb-5 text-2xl font-bold text-foreground">
        Your profile
      </Text>

      <View className="mb-7 rounded-2xl bg-primary p-5">
        <View className="flex-row items-center">
          <View className="mr-4 h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            <UserRound className="h-8 w-8 text-primary-foreground" />
          </View>
          <View className="flex-1">
            <Text className="text-xl font-bold text-primary-foreground">
              John Doe
            </Text>
            <Text className="mt-1 text-sm text-primary-foreground/80">
              john@example.com
            </Text>
          </View>
          <ChevronRight className="h-5 w-5 text-primary-foreground/80" />
        </View>
      </View>

      <SectionHeader
        title="Your health"
        subtitle="Quick access to your personal health information"
        className="mb-4"
      />

      <View>
        {profileLinks.map(
          ({ title, description, icon: Icon, color, background }) => (
            <Pressable
              key={title}
              className="mb-3 flex-row items-center rounded-2xl border border-border bg-card p-4"
            >
              <View
                className={`mr-4 h-11 w-11 items-center justify-center rounded-xl ${background}`}
              >
                <Icon className={`h-5 w-5 ${color}`} />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-foreground">{title}</Text>
                <Text className="mt-1 text-xs text-muted-foreground">
                  {description}
                </Text>
              </View>
              <ChevronRight className="ml-2 h-5 w-5 text-muted-foreground" />
            </Pressable>
          ),
        )}
      </View>
    </ScrollView>
  );
}
