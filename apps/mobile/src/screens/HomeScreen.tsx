import React, { useEffect, useState } from "react";
import { Platform, View, Text, TextInput, Pressable, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Button as ComposeButton,
  Card as ComposeCard,
  Checkbox as ComposeCheckbox,
  Column as ComposeColumn,
  Host,
  LinearProgressIndicator,
  ListItem as ComposeListItem,
  OutlinedTextField,
  RNHostView,
  Row as ComposeRow,
  Spacer as ComposeSpacer,
  Text as ComposeText,
  useNativeState,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";
import { Plus, Trash2 } from "lucide-react-native";

type Medication = {
  id: string;
  name: string;
  dosage: string;
  time: string;
  taken: boolean;
};

type HomeScreenProps = {
  userName: string;
  darkMode: boolean;
};

const STORAGE_KEY_MEDS = "@caresync/medications";

export default function HomeScreen({ userName, darkMode }: HomeScreenProps) {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  const [name, setName] = useState("");
  const [dosage, setDosage] = useState("");
  const [time, setTime] = useState("");

  const nativeNameState = useNativeState("");
  const nativeDosageState = useNativeState("");
  const nativeTimeState = useNativeState("");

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

  const handleAdd = () => {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const newMed: Medication = {
      id: Date.now().toString(),
      name: trimmedName,
      dosage: dosage.trim() || "1 dose",
      time: time.trim() || "08:00 AM",
      taken: false,
    };

    persist([newMed, ...medications]);
    setName("");
    setDosage("");
    setTime("");
    setShowAddForm(false);
  };

  const toggleTaken = (id: string) => {
    persist(
      medications.map((m) => (m.id === id ? { ...m, taken: !m.taken } : m)),
    );
  };

  const deleteMedication = (id: string) => {
    persist(medications.filter((m) => m.id !== id));
  };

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
  const iconColor = darkMode ? "#E2E8F0" : "#1E293B";

  if (Platform.OS === "android") {
    return (
      <ScrollView className="flex-1 bg-background">
        <Host
          matchContents={{ vertical: true }}
          colorScheme={darkMode ? "dark" : "light"}
        >
          <ComposeColumn modifiers={[fillMaxWidth(), padding(20, 20, 20, 28)]}>
            <ComposeText style={{ typography: "labelMedium" }}>
              {today}
            </ComposeText>
            <ComposeSpacer modifiers={[padding(0, 2, 0, 0)]} />
            <ComposeText style={{ typography: "headlineMedium" }}>
              {`${greeting}, ${userName}`}
            </ComposeText>

            <ComposeSpacer modifiers={[padding(0, 16, 0, 0)]} />

            {/* Daily progress card */}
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

            {/* Add medication button */}
            <ComposeButton
              onClick={() => setShowAddForm((prev) => !prev)}
              modifiers={[fillMaxWidth()]}
            >
              <ComposeRow>
                <RNHostView matchContents>
                  <Plus size={18} color={darkMode ? "#0F172A" : "#FFFFFF"} />
                </RNHostView>
                <ComposeSpacer modifiers={[padding(6, 0, 0, 0)]} />
                <ComposeText>
                  {showAddForm ? "Cancel" : "Add medication reminder"}
                </ComposeText>
              </ComposeRow>
            </ComposeButton>

            {/* Inline add form */}
            {showAddForm && (
              <>
                <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />
                <ComposeCard modifiers={[fillMaxWidth()]}>
                  <ComposeColumn
                    modifiers={[fillMaxWidth(), padding(16, 16, 16, 16)]}
                  >
                    <ComposeText style={{ typography: "titleSmall" }}>
                      New reminder
                    </ComposeText>
                    <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />
                    <OutlinedTextField
                      value={nativeNameState}
                      onValueChange={setName}
                      singleLine
                      modifiers={[fillMaxWidth()]}
                    >
                      <OutlinedTextField.Label>
                        <ComposeText>Medicine name</ComposeText>
                      </OutlinedTextField.Label>
                    </OutlinedTextField>
                    <ComposeSpacer modifiers={[padding(0, 10, 0, 0)]} />
                    <OutlinedTextField
                      value={nativeDosageState}
                      onValueChange={setDosage}
                      singleLine
                      modifiers={[fillMaxWidth()]}
                    >
                      <OutlinedTextField.Label>
                        <ComposeText>Dosage (e.g. 500 mg)</ComposeText>
                      </OutlinedTextField.Label>
                    </OutlinedTextField>
                    <ComposeSpacer modifiers={[padding(0, 10, 0, 0)]} />
                    <OutlinedTextField
                      value={nativeTimeState}
                      onValueChange={setTime}
                      singleLine
                      modifiers={[fillMaxWidth()]}
                    >
                      <OutlinedTextField.Label>
                        <ComposeText>Time (e.g. 08:00 AM)</ComposeText>
                      </OutlinedTextField.Label>
                    </OutlinedTextField>
                    <ComposeSpacer modifiers={[padding(0, 14, 0, 0)]} />
                    <ComposeButton
                      enabled={name.trim().length > 0}
                      onClick={handleAdd}
                      modifiers={[fillMaxWidth()]}
                    >
                      <ComposeText>Save reminder</ComposeText>
                    </ComposeButton>
                  </ComposeColumn>
                </ComposeCard>
              </>
            )}

            <ComposeSpacer modifiers={[padding(0, 16, 0, 0)]} />

            {/* Reminder list */}
            {medications.length === 0 ? (
              <ComposeCard modifiers={[fillMaxWidth()]}>
                <ComposeColumn
                  modifiers={[fillMaxWidth(), padding(20, 20, 20, 20)]}
                >
                  <ComposeText style={{ typography: "titleMedium" }}>
                    No reminders yet
                  </ComposeText>
                  <ComposeSpacer modifiers={[padding(0, 4, 0, 0)]} />
                  <ComposeText style={{ typography: "bodyMedium" }}>
                    Tap "Add medication reminder" above to schedule your first
                    dose.
                  </ComposeText>
                </ComposeColumn>
              </ComposeCard>
            ) : (
              <>
                <ComposeText style={{ typography: "titleMedium" }}>
                  Your reminders
                </ComposeText>
                <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />
                <ComposeCard modifiers={[fillMaxWidth()]}>
                  <ComposeColumn modifiers={[fillMaxWidth()]}>
                    {medications.map((med) => (
                      <ComposeListItem key={med.id} modifiers={[fillMaxWidth()]}>
                        <ComposeListItem.LeadingContent>
                          <ComposeCheckbox
                            value={med.taken}
                            onCheckedChange={() => toggleTaken(med.id)}
                          />
                        </ComposeListItem.LeadingContent>
                        <ComposeListItem.HeadlineContent>
                          <ComposeText style={{ typography: "titleSmall" }}>
                            {med.name}
                          </ComposeText>
                        </ComposeListItem.HeadlineContent>
                        <ComposeListItem.SupportingContent>
                          <ComposeText style={{ typography: "bodySmall" }}>
                            {`${med.dosage} · ${med.time}`}
                          </ComposeText>
                        </ComposeListItem.SupportingContent>
                        <ComposeListItem.TrailingContent>
                          <RNHostView matchContents>
                            <Pressable
                              onPress={() => deleteMedication(med.id)}
                              accessibilityLabel={`Delete ${med.name}`}
                              className="p-2"
                            >
                              <Trash2 size={18} color={iconColor} />
                            </Pressable>
                          </RNHostView>
                        </ComposeListItem.TrailingContent>
                      </ComposeListItem>
                    ))}
                  </ComposeColumn>
                </ComposeCard>
              </>
            )}
          </ComposeColumn>
        </Host>
      </ScrollView>
    );
  }

  // Web / iOS fallback
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 28,
      }}
    >
      <Text className="text-sm font-medium text-muted-foreground">{today}</Text>
      <Text className="mt-1 text-2xl font-bold text-foreground">
        {greeting}, {userName}
      </Text>

      <Pressable
        onPress={() => setShowAddForm((prev) => !prev)}
        className="mt-5 flex-row items-center justify-center rounded-xl bg-foreground py-3.5"
      >
        <Plus size={18} color={darkMode ? "#0F172A" : "#FFFFFF"} />
        <Text className="ml-2 font-semibold text-background">
          {showAddForm ? "Cancel" : "Add medication reminder"}
        </Text>
      </Pressable>

      {showAddForm && (
        <View className="mt-4 rounded-2xl border border-border bg-card p-4">
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Medicine name"
            placeholderTextColor="#94A3B8"
            className="mb-3 rounded-xl border border-border bg-background px-4 py-3 text-foreground"
          />
          <TextInput
            value={dosage}
            onChangeText={setDosage}
            placeholder="Dosage (e.g. 500 mg)"
            placeholderTextColor="#94A3B8"
            className="mb-3 rounded-xl border border-border bg-background px-4 py-3 text-foreground"
          />
          <TextInput
            value={time}
            onChangeText={setTime}
            placeholder="Time (e.g. 08:00 AM)"
            placeholderTextColor="#94A3B8"
            className="mb-3 rounded-xl border border-border bg-background px-4 py-3 text-foreground"
          />
          <Pressable
            disabled={!name.trim()}
            onPress={handleAdd}
            className="items-center rounded-xl bg-foreground py-3"
          >
            <Text className="font-semibold text-background">Save reminder</Text>
          </Pressable>
        </View>
      )}

      {medications.length === 0 ? (
        <View className="mt-6 rounded-2xl border border-border bg-card p-5">
          <Text className="text-base font-semibold text-foreground">
            No reminders yet
          </Text>
          <Text className="mt-1 text-sm text-muted-foreground">
            Tap "Add medication reminder" above to schedule your first dose.
          </Text>
        </View>
      ) : (
        <View className="mt-6">
          {medications.map((med) => (
            <View
              key={med.id}
              className="mb-3 flex-row items-center rounded-2xl border border-border bg-card p-4"
            >
              <Pressable
                onPress={() => toggleTaken(med.id)}
                className="flex-1"
              >
                <Text className="font-semibold text-foreground">
                  {med.name}
                </Text>
                <Text className="mt-0.5 text-xs text-muted-foreground">
                  {med.dosage} · {med.time} · {med.taken ? "Taken" : "Pending"}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => deleteMedication(med.id)}
                className="p-2"
              >
                <Trash2 size={18} color={iconColor} />
              </Pressable>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}
