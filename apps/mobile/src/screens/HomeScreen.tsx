import React, { useEffect, useState } from "react";
import {
  Platform,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Button as ComposeButton,
  Card as ComposeCard,
  Checkbox as ComposeCheckbox,
  Column as ComposeColumn,
  FlowRow,
  Host,
  LinearProgressIndicator,
  ListItem as ComposeListItem,
  OutlinedTextField,
  RNHostView,
  Row as ComposeRow,
  Spacer as ComposeSpacer,
  Text as ComposeText,
  TimePickerDialog,
  useNativeState,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";
import { Clock, Plus, Trash2 } from "lucide-react-native";

const MEDICINE_TYPES = [
  "Tablet",
  "Capsule",
  "Liquid",
  "Injection",
  "Drops",
  "Inhaler",
] as const;

const TABLET_SHAPES = [
  "Round",
  "Oval",
  "Capsule",
  "Square",
  "Triangle",
  "Diamond",
] as const;

const DOSAGE_UNITS = ["mg", "ml", "mcg", "IU", "drops", "tsp"] as const;

const REPEAT_OPTIONS = [
  "Daily",
  "Every 8h",
  "Every 12h",
  "Weekly",
  "As needed",
] as const;

const ALERT_MODES = [
  "Ringtone & Vibrate",
  "Ringtone only",
  "Vibrate only",
  "Silent",
] as const;

const RINGTONE_OPTIONS = [
  "System default",
  "Alarm tone",
  "Gentle chime",
  "Urgent beep",
] as const;

type MedicineType = (typeof MEDICINE_TYPES)[number];
type TabletShape = (typeof TABLET_SHAPES)[number];
type DosageUnit = (typeof DOSAGE_UNITS)[number];
type RepeatOption = (typeof REPEAT_OPTIONS)[number];
type AlertMode = (typeof ALERT_MODES)[number];
type RingtoneOption = (typeof RINGTONE_OPTIONS)[number];

type Medication = {
  id: string;
  name: string;
  dosageAmount: string;
  dosageUnit: DosageUnit;
  type: MedicineType;
  tabletShape?: TabletShape;
  timeIso: string;
  timeLabel: string;
  repeat: RepeatOption;
  alertMode: AlertMode;
  ringtone: RingtoneOption;
  taken: boolean;
};

type HomeScreenProps = {
  userName: string;
  darkMode: boolean;
};

const STORAGE_KEY_MEDS = "@caresync/medications";

function formatTime(date: Date): string {
  return date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ChipGroup<T extends string>({
  options,
  selected,
  onSelect,
  darkMode,
}: {
  options: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
  darkMode: boolean;
}) {
  return (
    <FlowRow>
      {options.map((option) => {
        const isSelected = option === selected;
        return (
          <RNHostView key={option} matchContents>
            <Pressable
              onPress={() => onSelect(option)}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 6,
                marginRight: 8,
                marginBottom: 8,
                borderRadius: 999,
                borderWidth: 1,
                borderColor: isSelected
                  ? darkMode
                    ? "#F5F5F5"
                    : "#171717"
                  : darkMode
                    ? "#404040"
                    : "#D4D4D4",
                backgroundColor: isSelected
                  ? darkMode
                    ? "#F5F5F5"
                    : "#171717"
                  : "transparent",
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: isSelected ? "600" : "400",
                  color: isSelected
                    ? darkMode
                      ? "#171717"
                      : "#FFFFFF"
                    : darkMode
                      ? "#E5E5E5"
                      : "#262626",
                }}
              >
                {option}
              </Text>
            </Pressable>
          </RNHostView>
        );
      })}
    </FlowRow>
  );
}

export default function HomeScreen({ userName, darkMode }: HomeScreenProps) {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const [name, setName] = useState("");
  const [dosageAmount, setDosageAmount] = useState("");
  const [dosageUnit, setDosageUnit] = useState<DosageUnit>("mg");
  const [medType, setMedType] = useState<MedicineType>("Tablet");
  const [tabletShape, setTabletShape] = useState<TabletShape>("Round");
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [repeat, setRepeat] = useState<RepeatOption>("Daily");
  const [alertMode, setAlertMode] = useState<AlertMode>("Ringtone & Vibrate");
  const [ringtone, setRingtone] = useState<RingtoneOption>("System default");

  const nativeNameState = useNativeState("");
  const nativeDosageState = useNativeState("");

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
      dosageAmount: dosageAmount.trim() || "1",
      dosageUnit,
      type: medType,
      tabletShape: medType === "Tablet" ? tabletShape : undefined,
      timeIso: selectedDate.toISOString(),
      timeLabel: formatTime(selectedDate),
      repeat,
      alertMode,
      ringtone,
      taken: false,
    };

    persist([newMed, ...medications]);
    setName("");
    setDosageAmount("");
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
                  <Plus size={18} color={darkMode ? "#171717" : "#FFFFFF"} />
                </RNHostView>
                <ComposeSpacer modifiers={[padding(6, 0, 0, 0)]} />
                <ComposeText>
                  {showAddForm ? "Cancel" : "Add medication reminder"}
                </ComposeText>
              </ComposeRow>
            </ComposeButton>

            {/* Full Native Add Form */}
            {showAddForm && (
              <>
                <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />
                <ComposeCard modifiers={[fillMaxWidth()]}>
                  <ComposeColumn
                    modifiers={[fillMaxWidth(), padding(16, 16, 16, 16)]}
                  >
                    <ComposeText style={{ typography: "titleMedium" }}>
                      New reminder
                    </ComposeText>
                    <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />

                    {/* Medicine Name */}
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

                    <ComposeSpacer modifiers={[padding(0, 14, 0, 0)]} />

                    {/* Medicine Type */}
                    <ComposeText style={{ typography: "labelLarge" }}>
                      Type
                    </ComposeText>
                    <ComposeSpacer modifiers={[padding(0, 6, 0, 0)]} />
                    <ChipGroup
                      options={MEDICINE_TYPES}
                      selected={medType}
                      onSelect={setMedType}
                      darkMode={darkMode}
                    />

                    {/* Tablet Shape (only for Tablet) */}
                    {medType === "Tablet" && (
                      <>
                        <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />
                        <ComposeText style={{ typography: "labelLarge" }}>
                          Tablet shape
                        </ComposeText>
                        <ComposeSpacer modifiers={[padding(0, 6, 0, 0)]} />
                        <ChipGroup
                          options={TABLET_SHAPES}
                          selected={tabletShape}
                          onSelect={setTabletShape}
                          darkMode={darkMode}
                        />
                      </>
                    )}

                    <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />

                    {/* Dosage Amount + Unit */}
                    <OutlinedTextField
                      value={nativeDosageState}
                      onValueChange={setDosageAmount}
                      singleLine
                      keyboardOptions={{ keyboardType: "decimal" }}
                      modifiers={[fillMaxWidth()]}
                    >
                      <OutlinedTextField.Label>
                        <ComposeText>{`Dosage amount (${dosageUnit})`}</ComposeText>
                      </OutlinedTextField.Label>
                    </OutlinedTextField>
                    <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />
                    <ComposeText style={{ typography: "labelLarge" }}>
                      Unit
                    </ComposeText>
                    <ComposeSpacer modifiers={[padding(0, 6, 0, 0)]} />
                    <ChipGroup
                      options={DOSAGE_UNITS}
                      selected={dosageUnit}
                      onSelect={setDosageUnit}
                      darkMode={darkMode}
                    />

                    <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />

                    {/* Native Android Time Picker */}
                    <ComposeText style={{ typography: "labelLarge" }}>
                      Reminder time
                    </ComposeText>
                    <ComposeSpacer modifiers={[padding(0, 6, 0, 0)]} />
                    <ComposeButton
                      onClick={() => setShowTimePicker(true)}
                      modifiers={[fillMaxWidth()]}
                    >
                      <ComposeRow>
                        <RNHostView matchContents>
                          <Clock
                            size={18}
                            color={darkMode ? "#171717" : "#FFFFFF"}
                          />
                        </RNHostView>
                        <ComposeSpacer modifiers={[padding(6, 0, 0, 0)]} />
                        <ComposeText>{formatTime(selectedDate)}</ComposeText>
                      </ComposeRow>
                    </ComposeButton>

                    <ComposeSpacer modifiers={[padding(0, 14, 0, 0)]} />

                    {/* Repeat Frequency */}
                    <ComposeText style={{ typography: "labelLarge" }}>
                      Repeat
                    </ComposeText>
                    <ComposeSpacer modifiers={[padding(0, 6, 0, 0)]} />
                    <ChipGroup
                      options={REPEAT_OPTIONS}
                      selected={repeat}
                      onSelect={setRepeat}
                      darkMode={darkMode}
                    />

                    <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />

                    {/* Alert / System Mode */}
                    <ComposeText style={{ typography: "labelLarge" }}>
                      Reminder alert
                    </ComposeText>
                    <ComposeSpacer modifiers={[padding(0, 6, 0, 0)]} />
                    <ChipGroup
                      options={ALERT_MODES}
                      selected={alertMode}
                      onSelect={setAlertMode}
                      darkMode={darkMode}
                    />

                    {/* Ringtone Option */}
                    {alertMode !== "Vibrate only" && alertMode !== "Silent" && (
                      <>
                        <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />
                        <ComposeText style={{ typography: "labelLarge" }}>
                          Ringtone
                        </ComposeText>
                        <ComposeSpacer modifiers={[padding(0, 6, 0, 0)]} />
                        <ChipGroup
                          options={RINGTONE_OPTIONS}
                          selected={ringtone}
                          onSelect={setRingtone}
                          darkMode={darkMode}
                        />
                      </>
                    )}

                    <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />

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

            {/* Native Android Time Picker Dialog */}
            {showTimePicker && (
              <TimePickerDialog
                initialDate={selectedDate.toISOString()}
                variant="picker"
                showVariantToggle
                onDateSelected={(date) => {
                  setSelectedDate(date);
                  setShowTimePicker(false);
                }}
                onDismissRequest={() => setShowTimePicker(false)}
              />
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
                    {medications.map((med) => {
                      const typeInfo =
                        med.type === "Tablet" && med.tabletShape
                          ? `${med.type} (${med.tabletShape})`
                          : med.type;
                      return (
                        <ComposeListItem
                          key={med.id}
                          modifiers={[fillMaxWidth()]}
                        >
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
                              {`${med.dosageAmount} ${med.dosageUnit} · ${typeInfo} · ${med.timeLabel} · ${med.repeat}\n${med.alertMode}${med.alertMode !== "Silent" && med.alertMode !== "Vibrate only" ? ` · ${med.ringtone}` : ""}`}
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
                      );
                    })}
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
        paddingTop: 16,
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
        <Plus size={18} color={darkMode ? "#171717" : "#FFFFFF"} />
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
            value={dosageAmount}
            onChangeText={setDosageAmount}
            placeholder={`Dosage amount (${dosageUnit})`}
            keyboardType="decimal-pad"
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
          ))}
        </View>
      )}
    </ScrollView>
  );
}
