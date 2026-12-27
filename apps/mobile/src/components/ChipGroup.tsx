import React from "react";
import { FilterChip, FlowRow, Text as ComposeText } from "@expo/ui/jetpack-compose";
import { padding } from "@expo/ui/jetpack-compose/modifiers";

type ChipGroupProps<T extends string> = {
  options: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
  darkMode?: boolean;
};

export default function ChipGroup<T extends string>({
  options,
  selected,
  onSelect,
}: ChipGroupProps<T>) {
  return (
    <FlowRow>
      {options.map((option) => (
        <FilterChip
          key={option}
          selected={option === selected}
          onClick={() => onSelect(option)}
          modifiers={[padding(0, 0, 8, 4)]}
        >
          <FilterChip.Label>
            <ComposeText>{option}</ComposeText>
          </FilterChip.Label>
        </FilterChip>
      ))}
    </FlowRow>
  );
}
