import React from "react";
import {
  IconButton,
  RNHostView,
  Row as ComposeRow,
  Spacer as ComposeSpacer,
  Text as ComposeText,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";
import { Minus, Plus } from "lucide-react-native";
import { DosageUnit } from "@/constants/medications";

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
  const iconColor = darkMode ? "#E5E5E5" : "#262626";
  const step = unit === "mg" || unit === "mcg" || unit === "IU" ? 50 : 1;

  return (
    <ComposeRow
      horizontalArrangement="spaceBetween"
      verticalAlignment="center"
      modifiers={[fillMaxWidth(), padding(0, 4, 0, 4)]}
    >
      <IconButton onClick={() => onChange(Math.max(1, amount - step))}>
        <RNHostView matchContents>
          <Minus size={18} color={iconColor} />
        </RNHostView>
      </IconButton>
      <ComposeSpacer modifiers={[padding(4, 0, 0, 0)]} />
      <ComposeText style={{ typography: "titleMedium" }}>
        {`${amount} ${unit}`}
      </ComposeText>
      <ComposeSpacer modifiers={[padding(4, 0, 0, 0)]} />
      <IconButton onClick={() => onChange(amount + step)}>
        <RNHostView matchContents>
          <Plus size={18} color={iconColor} />
        </RNHostView>
      </IconButton>
    </ComposeRow>
  );
}
