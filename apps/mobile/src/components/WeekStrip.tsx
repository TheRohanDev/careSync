import React from "react";
import { Pressable, Text, View } from "react-native";
import { RADIUS, SPACING, getThemeColors } from "@/constants/theme";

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
  const colors = getThemeColors(darkMode);
  const fg = colors.text;
  const muted = colors.subtle;
  const activeBg = colors.primary;
  const activeFg = colors.onPrimary;

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.md,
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
                borderRadius: RADIUS.pill,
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
