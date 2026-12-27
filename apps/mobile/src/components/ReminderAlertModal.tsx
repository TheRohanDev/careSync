import React from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { Check, Clock } from "lucide-react-native";
import {
  Medication,
  SNOOZE_OPTIONS,
  SnoozeOption,
  getTypeIcon,
} from "@/constants/medications";

type ReminderAlertModalProps = {
  medication: Medication | null;
  darkMode: boolean;
  onTaken: (id: string) => void;
  onSnooze: (id: string, minutes: number) => void;
};

function parseMinutes(option: SnoozeOption): number {
  return parseInt(option, 10) || 10;
}

export default function ReminderAlertModal({
  medication,
  darkMode,
  onTaken,
  onSnooze,
}: ReminderAlertModalProps) {
  if (!medication) return null;

  const MedIcon = getTypeIcon(medication.type);
  const bg = darkMode ? "#0A0A0A" : "#FFFFFF";
  const cardBg = darkMode ? "#171717" : "#F5F5F5";
  const fg = darkMode ? "#F5F5F5" : "#171717";
  const muted = darkMode ? "#A3A3A3" : "#525252";
  const border = darkMode ? "#262626" : "#E5E5E5";

  return (
    <Modal
      visible={Boolean(medication)}
      animationType="fade"
      transparent={false}
      onRequestClose={() => {}}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: bg,
          justifyContent: "space-between",
          paddingHorizontal: 24,
          paddingTop: 64,
          paddingBottom: 40,
        }}
      >
        <View style={{ alignItems: "center" }}>
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 999,
              backgroundColor: cardBg,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 24,
            }}
          >
            <MedIcon size={36} color={fg} />
          </View>
          <Text style={{ fontSize: 13, color: muted, marginBottom: 6 }}>
            Time for your medication
          </Text>
          <Text
            style={{
              fontSize: 30,
              fontWeight: "700",
              color: fg,
              textAlign: "center",
            }}
          >
            {medication.name}
          </Text>
          <Text style={{ fontSize: 16, color: muted, marginTop: 8 }}>
            {medication.dosageAmount} {medication.dosageUnit} · {medication.type}
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginTop: 12,
              paddingHorizontal: 14,
              paddingVertical: 6,
              borderRadius: 999,
              backgroundColor: cardBg,
            }}
          >
            <Clock size={14} color={muted} />
            <Text style={{ fontSize: 13, color: muted, marginLeft: 6 }}>
              {medication.timeLabel} · {medication.repeat}
            </Text>
          </View>
        </View>

        <View>
          <Pressable
            onPress={() => onTaken(medication.id)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: fg,
              paddingVertical: 16,
              borderRadius: 999,
              marginBottom: 20,
            }}
          >
            <Check size={20} color={bg} />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: bg,
                marginLeft: 8,
              }}
            >
              Taken
            </Text>
          </Pressable>

          <Text
            style={{
              fontSize: 13,
              color: muted,
              textAlign: "center",
              marginBottom: 10,
            }}
          >
            Take later (snooze)
          </Text>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            {SNOOZE_OPTIONS.map((option) => (
              <Pressable
                key={option}
                onPress={() => onSnooze(medication.id, parseMinutes(option))}
                style={{
                  flex: 1,
                  marginHorizontal: 4,
                  paddingVertical: 12,
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: border,
                  backgroundColor: cardBg,
                  alignItems: "center",
                }}
              >
                <Text style={{ fontSize: 13, fontWeight: "600", color: fg }}>
                  {option}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}
