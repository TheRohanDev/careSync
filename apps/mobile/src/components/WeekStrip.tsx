import React from "react";
import {
  Box,
  Column as ComposeColumn,
  Row as ComposeRow,
  Spacer as ComposeSpacer,
  Surface,
  Text as ComposeText,
} from "@expo/ui/jetpack-compose";
import { clickable, fillMaxWidth, padding, size } from "@expo/ui/jetpack-compose/modifiers";
import { getThemeColors } from "@/constants/theme";

type WeekStripProps = {
  selectedDayIndex: number;
  darkMode: boolean;
  onSelectDay: (dayIndex: number) => void;
};

const DAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

function getCurrentWeekDates(): Date[] {
  const now = new Date();
  const day = now.getDay();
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

  return (
    <ComposeRow
      horizontalArrangement="spaceBetween"
      verticalAlignment="center"
      modifiers={[fillMaxWidth(), padding(4, 10, 4, 10)]}
    >
      {weekDates.map((date, idx) => {
        const isSelected = idx === selectedDayIndex;
        return (
          <ComposeColumn
            key={date.toISOString()}
            horizontalAlignment="center"
            modifiers={[clickable(() => onSelectDay(idx)), padding(2, 0, 2, 0)]}
          >
            <ComposeText style={{ typography: "labelSmall" }}>
              {DAY_LABELS[idx]}
            </ComposeText>
            <ComposeSpacer modifiers={[padding(0, 6, 0, 0)]} />
            <Surface
              color={isSelected ? colors.primary : "transparent"}
              contentColor={isSelected ? colors.onPrimary : colors.text}
              modifiers={[size(36, 36)]}
            >
              <Box contentAlignment="center" modifiers={[size(36, 36)]}>
                <ComposeText style={{ typography: "labelLarge" }}>
                  {String(date.getDate())}
                </ComposeText>
              </Box>
            </Surface>
          </ComposeColumn>
        );
      })}
    </ComposeRow>
  );
}
