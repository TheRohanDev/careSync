import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  RefreshControl,
} from "react-native";
import {
  Activity,
  Bell,
  CalendarDays,
  CheckCircle,
  ChevronRight,
  Clock,
  Droplet,
  Plus,
} from "lucide-react-native";

import Card from "@/components/Card";
import SectionHeader from "@/components/SectionHeader";
import MedicationItem from "@/components/MedicationItem";

type Medication = {
  id: string;
  name: string;
  time: string;
  dosage: string;
  taken: boolean;
};

const MEDICATIONS: Medication[] = [
  {
    id: "1",
    name: "Vitamin D3",
    time: "08:00 AM",
    dosage: "1000 IU",
    taken: false,
  },
  {
    id: "2",
    name: "Omega-3",
    time: "12:00 PM",
    dosage: "1000 mg",
    taken: true,
  },
  {
    id: "3",
    name: "Magnesium",
    time: "09:00 PM",
    dosage: "400 mg",
    taken: false,
  },
];

const GREETINGS = ["Good morning", "Good afternoon", "Good evening"];

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [medications, setMedications] = useState(MEDICATIONS);
  const [greeting, setGreeting] = useState(GREETINGS[0]);

  useEffect(() => {
    const hour = new Date().getHours();
    setGreeting(
      hour < 12 ? GREETINGS[0] : hour < 18 ? GREETINGS[1] : GREETINGS[2],
    );
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 700);
  };

  const toggleMedication = (id: string) => {
    setMedications((current) =>
      current.map((medication) =>
        medication.id === id
          ? { ...medication, taken: !medication.taken }
          : medication,
      ),
    );
  };

  const takenCount = medications.filter(
    (medication) => medication.taken,
  ).length;
  const today = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());

  const quickActions = [
    {
      label: "Log symptom",
      icon: Plus,
      color: "text-primary",
      background: "bg-primary/10",
    },
    {
      label: "Health records",
      icon: Activity,
      color: "text-blue-600",
      background: "bg-blue-500/10",
    },
    {
      label: "Appointments",
      icon: Clock,
      color: "text-amber-600",
      background: "bg-amber-500/10",
    },
    {
      label: "Emergency contacts",
      icon: Bell,
      color: "text-rose-600",
      background: "bg-rose-500/10",
    },
  ];

  return (
    <ScrollView
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor="#059669"
          colors={["#059669"]}
        />
      }
      className="flex-1"
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 28,
      }}
    >
      <View className="mb-6 flex-row items-center justify-between">
        <View>
          <Text className="text-sm font-medium text-muted-foreground">
            {today}
          </Text>
          <Text className="mt-1 text-2xl font-bold text-foreground">
            {greeting}
          </Text>
          <Text className="mt-1 text-sm text-muted-foreground">
            Here’s your health at a glance
          </Text>
        </View>
        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
          <Activity className="h-6 w-6 text-primary" />
        </View>
      </View>

      <View className="mb-7 rounded-2xl bg-primary p-5">
        <View className="flex-row items-center justify-between">
          <View className="flex-1 pr-3">
            <Text className="text-sm font-medium text-primary-foreground/80">
              Your daily progress
            </Text>
            <Text className="mt-1 text-2xl font-bold text-primary-foreground">
              {takenCount} of {medications.length} doses
            </Text>
            <Text className="mt-1 text-sm text-primary-foreground/80">
              Keep up your healthy routine
            </Text>
          </View>
          <View className="h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <CheckCircle className="h-7 w-7 text-primary-foreground" />
          </View>
        </View>
        <View className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
          <View
            className="h-full rounded-full bg-white"
            style={{
              width: `${medications.length ? (takenCount / medications.length) * 100 : 0}%`,
            }}
          />
        </View>
      </View>

      <View className="mb-2">
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-lg font-semibold text-foreground">
            Today's Medications
          </Text>
          <Text className="text-xs font-medium text-primary">
            {takenCount} / {medications.length} taken
          </Text>
        </View>
        {medications.map((medication) => (
          <MedicationItem
            key={medication.id}
            {...medication}
            onPress={() => toggleMedication(medication.id)}
          />
        ))}
      </View>

      <View className="mt-4">
        <SectionHeader title="Quick actions" className="mb-4" />
        <View className="flex-row flex-wrap justify-between">
          {quickActions.map(({ label, icon: Icon, color, background }) => (
            <Pressable
              key={label}
              className="mb-3 w-[48%] rounded-2xl border border-border bg-card p-4"
            >
              <View
                className={`mb-3 h-10 w-10 items-center justify-center rounded-xl ${background}`}
              >
                <Icon className={`h-5 w-5 ${color}`} />
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="flex-1 text-sm font-medium text-foreground">
                  {label}
                </Text>
                <ChevronRight className="ml-1 h-4 w-4 text-muted-foreground" />
              </View>
            </Pressable>
          ))}
        </View>
      </View>

      <View className="mt-4">
        <SectionHeader title="Wellness tip" className="mb-4" />
        <Card className="flex-row items-start">
          <View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10">
            <Droplet className="h-5 w-5 text-sky-600" />
          </View>
          <View className="flex-1">
            <Text className="font-semibold text-foreground">Stay hydrated</Text>
            <Text className="mt-1 text-sm leading-5 text-muted-foreground">
              Drink water regularly throughout the day to support your
              wellbeing.
            </Text>
          </View>
        </Card>
      </View>
    </ScrollView>
  );
}
