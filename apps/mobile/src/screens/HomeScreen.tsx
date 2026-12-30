import React, { useEffect, useRef, useState } from "react";
import {
  Platform,
  View,
  Text,
  Pressable,
  ScrollView,
  Vibration,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  AlertDialog,
  Button as ComposeButton,
  Card as ComposeCard,
  Column as ComposeColumn,
  Host,
  LinearProgressIndicator,
  RNHostView,
  Row as ComposeRow,
  Spacer as ComposeSpacer,
  Text as ComposeText,
  TextButton,
  TimePickerDialog,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";
import { Plus, Trash2 } from "lucide-react-native";
import MedicationForm from "@/components/MedicationForm";
import ReminderAlertModal from "@/components/ReminderAlertModal";
import ReminderList from "@/components/ReminderList";
import WeekStrip from "@/components/WeekStrip";
import {
  Medication,
  RingtoneOption,
  WEEK_DAYS,
  formatTime,
  getTypeIcon,
} from "@/constants/medications";
import { getThemeColors } from "@/constants/theme";
import { playAlarmSound, stopAlarmSound } from "@/utils/sound";
import useHardwareBack from "@/hooks/useHardwareBack";
import {
  cancelNativeAlarm,
  scheduleNativeAlarm,
} from "../../modules/alarm-scheduler";

type HomeScreenProps = {
  userName: string;
  darkMode: boolean;
};

const STORAGE_KEY_MEDS = "@caresync/medications";

export default function HomeScreen({ userName, darkMode }: HomeScreenProps) {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingMed, setEditingMed] = useState<Medication | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Medication | null>(null);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(() => {
    const day = new Date().getDay();
    return day === 0 ? 6 : day - 1;
  });
  const [activeAlert, setActiveAlert] = useState<Medication | null>(null);
  const triggeredRef = useRef<Set<string>>(new Set());

  useEffect(() => () => stopAlarmSound(), []);

  useHardwareBack(() => {
    if (showTimePicker) {
      setShowTimePicker(false);
      return true;
    }
    if (showAddForm) {
      setEditingMed(null);
      setShowAddForm(false);
      return true;
    }
    return false;
  });

  useEffect(() => {
    const checkDueReminders = () => {
      const now = new Date();
      const nowLabel = formatTime(now);
      const todayDay = WEEK_DAYS[now.getDay()];
      const due = medications.find((m) => {
        if (m.taken) return false;
        if (
          m.repeat === "Selected days" &&
          m.selectedDays?.length &&
          !m.selectedDays.includes(todayDay)
        ) {
          return false;
        }
        const times = m.scheduleTimes?.length ? m.scheduleTimes : [m.timeLabel];
        if (!times.includes(nowLabel)) return false;
        const triggerKey = `${m.id}-${now.toDateString()}-${nowLabel}`;
        if (!triggeredRef.current.has(triggerKey)) {
          triggeredRef.current.add(triggerKey);
          return true;
        }
        return false;
      });
      if (due && !activeAlert) {
        triggerAlarm(due);
      }
    };
    const interval = setInterval(checkDueReminders, 15000);
    return () => clearInterval(interval);
  }, [medications, activeAlert]);

  const triggerAlarm = async (med: Medication) => {
    let soundEnabled = true;
    let vibrateEnabled = true;
    let ringtone: RingtoneOption = "Melody";
    let customUri: string | null = null;
    try {
      const raw = await AsyncStorage.getItem("@caresync/alarm_settings");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.soundEnabled === "boolean")
          soundEnabled = parsed.soundEnabled;
        if (typeof parsed.vibrateEnabled === "boolean")
          vibrateEnabled = parsed.vibrateEnabled;
        if (parsed.ringtone) ringtone = parsed.ringtone;
        if (parsed.customRingtoneUri) customUri = parsed.customRingtoneUri;
      }
    } catch {
      // use defaults
    }
    if (soundEnabled) playAlarmSound(ringtone, true, customUri);
    if (vibrateEnabled) Vibration.vibrate([0, 250, 150, 250]);
    setActiveAlert(med);
  };

  const handleSnooze = (id: string, minutes: number) => {
    stopAlarmSound();
    const nextTime = new Date(Date.now() + minutes * 60 * 1000);
    persist(
      medications.map((m) =>
        m.id === id
          ? {
              ...m,
              timeIso: nextTime.toISOString(),
              timeLabel: formatTime(nextTime),
            }
          : m,
      ),
    );
    setActiveAlert(null);
  };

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

  const cancelMedAlarms = (med: Medication) => {
    cancelNativeAlarm(med.id);
    const count = med.scheduleTimes?.length ?? 1;
    for (let i = 0; i < count; i++) {
      cancelNativeAlarm(`${med.id}_${i}`);
    }
  };

  const scheduleMedAlarm = async (med: Medication) => {
    let ringtoneUri: string | null = null;
    try {
      const raw = await AsyncStorage.getItem("@caresync/alarm_settings");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.customRingtoneUri) ringtoneUri = parsed.customRingtoneUri;
      }
    } catch {
      // use default alarm sound
    }
    const base = new Date(med.timeIso);
    const gapMs =
      med.gapHours ? (parseInt(med.gapHours, 10) || 8) * 60 * 60 * 1000 : 0;
    const count = med.scheduleTimes?.length ?? 1;
    for (let i = 0; i < count; i++) {
      const target = new Date(base.getTime() + i * gapMs);
      if (target.getTime() <= Date.now()) {
        target.setDate(target.getDate() + 1);
      }
      scheduleNativeAlarm(
        `${med.id}_${i}`,
        med.name,
        `${med.dosageAmount} ${med.dosageUnit} · ${med.type}`,
        target.getTime(),
        ringtoneUri,
      );
    }
  };

  const handleSave = (med: Medication) => {
    if (editingMed) {
      persist(medications.map((m) => (m.id === med.id ? med : m)));
      setEditingMed(null);
    } else {
      persist([med, ...medications]);
    }
    scheduleMedAlarm(med);
    setShowAddForm(false);
  };

  const handleEdit = (med: Medication) => {
    setEditingMed(med);
    setSelectedDate(new Date(med.timeIso));
    setShowAddForm(true);
  };

  const toggleTaken = (id: string) => {
    const target = medications.find((m) => m.id === id);
    if (target) {
      if (!target.taken) cancelMedAlarms(target);
      else scheduleMedAlarm({ ...target, taken: false });
    }
    persist(
      medications.map((m) => (m.id === id ? { ...m, taken: !m.taken } : m)),
    );
  };

  const deleteMedication = (id: string) => {
    const target = medications.find((m) => m.id === id);
    if (target) cancelMedAlarms(target);
    else cancelNativeAlarm(id);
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
  const colors = getThemeColors(darkMode);
  const iconColor = colors.text;

  if (Platform.OS === "android") {
    return (
      <ScrollView className="flex-1 bg-background">
        <Host
          matchContents={{ vertical: true }}
          colorScheme={darkMode ? "dark" : "light"}
          seedColor={colors.primary}
        >
          <ComposeColumn modifiers={[fillMaxWidth(), padding(20, 12, 20, 28)]}>
            {/* Top pastel pink hero banner card matching mockup */}
            <ComposeCard
              colors={{
                containerColor: colors.heroBg,
                contentColor: colors.heroFg,
              }}
              modifiers={[fillMaxWidth()]}
            >
              <ComposeColumn
                modifiers={[fillMaxWidth(), padding(20, 20, 20, 20)]}
              >
                <ComposeText style={{ typography: "labelMedium" }}>
                  {today}
                </ComposeText>
                <ComposeSpacer modifiers={[padding(0, 2, 0, 0)]} />
                <ComposeText style={{ typography: "headlineSmall" }}>
                  {`${greeting}, ${userName}`}
                </ComposeText>
                <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />
                <ComposeText style={{ typography: "labelLarge" }}>
                  CREATE NEW SCHEDULE
                </ComposeText>
                <ComposeSpacer modifiers={[padding(0, 10, 0, 0)]} />
                <ComposeButton
                  colors={{
                    containerColor: colors.heroButtonBg,
                    contentColor: colors.heroButtonFg,
                  }}
                  onClick={() => {
                    if (showAddForm) setEditingMed(null);
                    setShowAddForm((prev) => !prev);
                  }}
                >
                  <ComposeRow>
                    <RNHostView matchContents>
                      <Plus size={16} color={colors.heroButtonFg} />
                    </RNHostView>
                    <ComposeSpacer modifiers={[padding(6, 0, 0, 0)]} />
                    <ComposeText>
                      {showAddForm ? "Cancel" : "Start"}
                    </ComposeText>
                  </ComposeRow>
                </ComposeButton>
              </ComposeColumn>
            </ComposeCard>

            <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />

            {/* Week day strip (M T W T F S S) */}
            <WeekStrip
              selectedDayIndex={selectedDayIndex}
              darkMode={darkMode}
              onSelectDay={setSelectedDayIndex}
            />

            <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />

            {medications.length > 0 && (
              <>
                <ComposeCard modifiers={[fillMaxWidth()]}>
                  <ComposeColumn
                    modifiers={[fillMaxWidth(), padding(16, 14, 16, 14)]}
                  >
                    <ComposeText style={{ typography: "labelMedium" }}>
                      {`Today's progress · ${takenCount} of ${medications.length} taken`}
                    </ComposeText>
                    <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />
                    <LinearProgressIndicator
                      progress={progress}
                      modifiers={[fillMaxWidth()]}
                    />
                  </ComposeColumn>
                </ComposeCard>
                <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />
              </>
            )}

            {showAddForm && (
              <>
                <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />
                <MedicationForm
                  key={editingMed?.id ?? "new"}
                  darkMode={darkMode}
                  selectedDate={selectedDate}
                  initialMedication={editingMed}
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
              onEdit={handleEdit}
              onDelete={(id) => {
                const target = medications.find((m) => m.id === id) ?? null;
                setPendingDelete(target);
              }}
            />
            {pendingDelete && (
              <AlertDialog onDismissRequest={() => setPendingDelete(null)}>
                <AlertDialog.Title>
                  <ComposeText>Delete reminder</ComposeText>
                </AlertDialog.Title>
                <AlertDialog.Text>
                  <ComposeText>
                    {`Are you sure you want to delete "${pendingDelete.name}"?`}
                  </ComposeText>
                </AlertDialog.Text>
                <AlertDialog.DismissButton>
                  <TextButton onClick={() => setPendingDelete(null)}>
                    <ComposeText>Cancel</ComposeText>
                  </TextButton>
                </AlertDialog.DismissButton>
                <AlertDialog.ConfirmButton>
                  <TextButton
                    onClick={() => {
                      deleteMedication(pendingDelete.id);
                      setPendingDelete(null);
                    }}
                  >
                    <ComposeText>Delete</ComposeText>
                  </TextButton>
                </AlertDialog.ConfirmButton>
              </AlertDialog>
            )}
            <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />
            <ComposeRow
              horizontalArrangement="center"
              modifiers={[fillMaxWidth()]}
            >
              <TextButton
                onClick={() => {
                  triggerAlarm(
                    medications[0] ?? {
                      id: "demo",
                      name: "Sample Medicine",
                      dosageAmount: 500,
                      dosageUnit: "mg",
                      type: "Tablet",
                      timeIso: new Date().toISOString(),
                      timeLabel: formatTime(new Date()),
                      repeat: "Daily",
                      taken: false,
                    },
                  );
                }}
              >
                <ComposeText>Test reminder</ComposeText>
              </TextButton>
            </ComposeRow>
          </ComposeColumn>
        </Host>
        <ReminderAlertModal
          medication={activeAlert}
          darkMode={darkMode}
          onTaken={(id) => {
            stopAlarmSound();
            if (id !== "demo") toggleTaken(id);
            setActiveAlert(null);
          }}
          onSnooze={(id, minutes) => {
            stopAlarmSound();
            if (id !== "demo") handleSnooze(id, minutes);
            else setActiveAlert(null);
          }}
        />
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
