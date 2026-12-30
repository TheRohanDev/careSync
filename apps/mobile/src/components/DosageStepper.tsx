import React from "react";
import {
  Column as ComposeColumn,
  IconButton,
  RNHostView,
  Row as ComposeRow,
  Slider,
  Spacer as ComposeSpacer,
  Text as ComposeText,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";
import { Minus, Plus } from "lucide-react-native";
import { DosageUnit } from "@/constants/medications";
import { getThemeColors } from "@/constants/theme";

type DosageStepperProps = {
  amount: number;
  unit: DosageUnit;
  darkMode: boolean;
  onChange: (next: number) => void;
};

export default function DosageStepper({
  amount,
  unit,
  darkMode,
  onChange,
}: DosageStepperProps) {
  const colors = getThemeColors(darkMode);
  const isLargeUnit = unit === "mg" || unit === "mcg" || unit === "IU";
  const step = isLargeUnit ? 50 : 1;
  const max = isLargeUnit ? 1000 : 20;

  return (
    <ComposeColumn modifiers={[fillMaxWidth(), padding(0, 4, 0, 4)]}>
      <ComposeRow
        horizontalArrangement="spaceBetween"
        verticalAlignment="center"
        modifiers={[fillMaxWidth()]}
      >
        <IconButton onClick={() => onChange(Math.max(step, amount - step))}>
          <RNHostView matchContents>
            <Minus size={18} color={colors.text} />
          </RNHostView>
        </IconButton>
        <ComposeSpacer modifiers={[padding(4, 0, 0, 0)]} />
        <ComposeText style={{ typography: "titleMedium" }}>
          {`${amount} ${unit}`}
        </ComposeText>
        <ComposeSpacer modifiers={[padding(4, 0, 0, 0)]} />
        <IconButton onClick={() => onChange(Math.min(max, amount + step))}>
          <RNHostView matchContents>
            <Plus size={18} color={colors.text} />
          </RNHostView>
        </IconButton>
      </ComposeRow>
      <Slider
        value={amount}
        min={step}
        max={max}
        onValueChange={(val) => {
          const snapped = Math.round(val / step) * step;
          onChange(Math.max(step, Math.min(max, snapped)));
        }}
        modifiers={[fillMaxWidth(), padding(8, 0, 8, 0)]}
      />
    </ComposeColumn>
  );
}
