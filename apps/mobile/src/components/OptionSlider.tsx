import React from "react";
import {
  Column as ComposeColumn,
  Row as ComposeRow,
  Slider,
  Spacer as ComposeSpacer,
  Text as ComposeText,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";

type OptionSliderProps<T extends string> = {
  label: string;
  options: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
};

export default function OptionSlider<T extends string>({
  label,
  options,
  selected,
  onSelect,
}: OptionSliderProps<T>) {
  const maxIndex = Math.max(0, options.length - 1);
  const currentIndex = Math.max(0, options.indexOf(selected));

  return (
    <ComposeColumn modifiers={[fillMaxWidth(), padding(16, 10, 16, 6)]}>
      <ComposeRow
        horizontalArrangement="spaceBetween"
        verticalAlignment="center"
        modifiers={[fillMaxWidth()]}
      >
        <ComposeText style={{ typography: "titleSmall" }}>{label}</ComposeText>
        <ComposeText style={{ typography: "labelLarge" }}>
          {selected}
        </ComposeText>
      </ComposeRow>
      <ComposeSpacer modifiers={[padding(0, 2, 0, 0)]} />
      <Slider
        value={currentIndex}
        min={0}
        max={maxIndex}
        steps={Math.max(0, options.length - 2)}
        onValueChange={(val) => {
          const idx = Math.max(0, Math.min(maxIndex, Math.round(val)));
          onSelect(options[idx]);
        }}
        modifiers={[fillMaxWidth()]}
      />
    </ComposeColumn>
  );
}
