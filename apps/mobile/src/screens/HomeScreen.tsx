import React, { useEffect, useState } from "react";
import { Platform, View, Text, Pressable, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Button as ComposeButton,
  Card as ComposeCard,
  Column as ComposeColumn,
  Host,
  LinearProgressIndicator,
  RNHostView,
  Row as ComposeRow,
  Spacer as ComposeSpacer,
  Text as ComposeText,
  TimePickerDialog,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";
import { Plus, Trash2 } from "lucide-react-native";
import MedicationForm from "@/components/MedicationForm";
import ReminderList from "@/components/ReminderList";
import { Medication, getTypeIcon } from "@/constants/medications";

type HomeScreenProps = {
  userName: string;
  darkMode: boolean;
};

const STORAGE_KEY_MEDS = "@caresync/medications";

export default function HomeScreen({ userName, darkMode }: HomeScreenProps) {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY_MEDS).then((raw) => {
      if (raw) {
        try {
          setMedications(JSON.parse(raw));
        } catch {
          // ignore malformed data
        }
      }
    });
  }, []);

  const persist = (next: Medication[]) => {
    setMedications(next);
    AsyncStorage.setItem(STORAGE_KEY_MEDS, JSON.stringify(next)).catch(() => {});
  };

  const handleSave = (med: Medication) => {
    persist([med, ...medications]);
    setShowAddForm(false);
  };

  const toggleTaken = (id: string) =>
    persist(
      medications.map((m) => (m.id === id ? { ...m, taken: !m.taken } : m)),
    );

  const deleteMedication = (id: string) =>
    persist(medications.filter((m) => m.id !== id));

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const today = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());

  const takenCount = medications.filter((m) => m.taken).length;
  const progress = medications.length ? takenCount / medications.length : 0;
  const btnIconColor = darkMode ? "#171717" : "#FFFFFF";
  const iconColor = darkMode ? "#E5E5E5" : "#262626";

  if (Platform.OS === "android") {
    return (
      <ScrollView className="flex-1 bg-background">
        <Host
          matchContents={{ vertical: true }}
          colorScheme={darkMode ? "dark" : "light"}
        >
          <ComposeColumn modifiers={[fillMaxWidth(), padding(20, 16, 20, 28)]}>
            <ComposeText style={{ typography: "labelMedium" }}>
              {today}
            </ComposeText>
            <ComposeSpacer modifiers={[padding(0, 2, 0, 0)]} />
            <ComposeText style={{ typography: "headlineMedium" }}>
              {`${greeting}, ${userName}`}
            </ComposeText>

            <ComposeSpacer modifiers={[padding(0, 16, 0, 0)]} />

            {medications.length > 0 && (
              <>
                <ComposeCard modifiers={[fillMaxWidth()]}>
                  <ComposeColumn
                    modifiers={[fillMaxWidth(), padding(16, 16, 16, 16)]}
                  >
                    <ComposeText style={{ typography: "labelMedium" }}>
                      Today's progress
                    </ComposeText>
                    <ComposeSpacer modifiers={[padding(0, 4, 0, 0)]} />
                    <ComposeText style={{ typography: "titleLarge" }}>
                      {`${takenCount} of ${medications.length} taken`}
                    </ComposeText>
                    <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />
                    <LinearProgressIndicator
                      progress={progress}
                      modifiers={[fillMaxWidth()]}
                    />
                  </ComposeColumn>
                </ComposeCard>
                <ComposeSpacer modifiers={[padding(0, 16, 0, 0)]} />
              </>
            )}

            <ComposeButton
              onClick={() => setShowAddForm((prev) => !prev)}
              modifiers={[fillMaxWidth()]}
            >
              <ComposeRow>
                <RNHostView matchContents>
                  <Plus size={18} color={btnIconColor} />
                </RNHostView>
                <ComposeSpacer modifiers={[padding(6, 0, 0, 0)]} />
                <ComposeText>
                  {showAddForm ? "Cancel" : "Add reminder"}
                </ComposeText>
              </ComposeRow>
            </ComposeButton>

            {showAddForm && (
              <>
                <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />
                <MedicationForm
                  darkMode={darkMode}
                  selectedDate={selectedDate}
                  onOpenTimePicker={() => setShowTimePicker(true)}
                  onSave={handleSave}
                />
              </>
            )}

            {showTimePicker && (
              <TimePickerDialog
                initialDate={selectedDate.toISOString()}
                variant="picker"
                showVariantToggle={false}
                onDateSelected={(date) => {
                  setSelectedDate(date);
                  setShowTimePicker(false);
                }}
                onDismissRequest={() => setShowTimePicker(false)}
              />
            )}

            <ComposeSpacer modifiers={[padding(0, 16, 0, 0)]} />
            <ReminderList
              medications={medications}
              darkMode={darkMode}
              onToggle={toggleTaken}
              onDelete={deleteMedication}
            />
          </ComposeColumn>
        </Host>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 28,
      }}
    >
      <Text className="text-sm font-medium text-muted-foreground">{today}</Text>
      <Text className="mt-1 text-2xl font-bold text-foreground">
        {greeting}, {userName}
      </Text>
      <View className="mt-6">
        {medications.map((med) => {
          const MedIcon = getTypeIcon(med.type);
          return (
            <View
              key={med.id}
              className="mb-3 flex-row items-center rounded-2xl border border-border bg-card p-4"
            >
              <MedIcon size={20} color={iconColor} />
              <Pressable
                onPress={() => toggleTaken(med.id)}
                className="ml-3 flex-1"
              >
                <Text className="font-semibold text-foreground">{med.name}</Text>
                <Text className="mt-0.5 text-xs text-muted-foreground">
                  {med.dosageAmount} {med.dosageUnit} · {med.type} ·{" "}
                  {med.timeLabel} · {med.repeat}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => deleteMedication(med.id)}
                className="p-2"
              >
                <Trash2 size={18} color={iconColor} />
              </Pressable>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}
