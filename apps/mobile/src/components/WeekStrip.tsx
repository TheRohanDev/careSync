import React from "react";
import { Pressable, Text, View } from "react-native";

type WeekStripProps = {
  selectedDayIndex: number;
  darkMode: boolean;
  onSelectDay: (dayIndex: number) => void;
};

const DAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

function getCurrentWeekDates(): Date[] {
  const now = new Date();
  const day = now.getDay(); // 0 = Sun, 1 = Mon...
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diffToMonday);

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

export default function WeekStrip({
  selectedDayIndex,
  darkMode,
  onSelectDay,
}: WeekStripProps) {
  const weekDates = getCurrentWeekDates();
  const fg = darkMode ? "#F5F5F5" : "#171717";
  const muted = darkMode ? "#737373" : "#737373";
  const activeBg = darkMode ? "#F5F5F5" : "#171717";
  const activeFg = darkMode ? "#0A0A0A" : "#FFFFFF";

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingVertical: 12,
      }}
    >
      {weekDates.map((date, idx) => {
        const isSelected = idx === selectedDayIndex;
        return (
          <Pressable
            key={date.toISOString()}
            onPress={() => onSelectDay(idx)}
            style={{ alignItems: "center", width: 40 }}
          >
            <Text
              style={{
                fontSize: 12,
                color: muted,
                marginBottom: 6,
                fontWeight: "500",
              }}
            >
              {DAY_LABELS[idx]}
            </Text>
            <View
              style={{
                width: 34,
                height: 34,
                borderRadius: 999,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: isSelected ? activeBg : "transparent",
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "700",
                  color: isSelected ? activeFg : fg,
                }}
              >
                {date.getDate()}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
