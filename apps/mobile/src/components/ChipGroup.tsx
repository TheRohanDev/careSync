import React from "react";
import { Pressable, Text } from "react-native";
import { FlowRow, RNHostView } from "@expo/ui/jetpack-compose";

type ChipGroupProps<T extends string> = {
  options: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
  darkMode: boolean;
};

export default function ChipGroup<T extends string>({
  options,
  selected,
  onSelect,
  darkMode,
}: ChipGroupProps<T>) {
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
