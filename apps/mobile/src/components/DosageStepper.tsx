import React from "react";
import { Pressable, Text, View } from "react-native";
import { RNHostView } from "@expo/ui/jetpack-compose";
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
  const borderColor = darkMode ? "#404040" : "#D4D4D4";
  const step = unit === "mg" || unit === "mcg" || unit === "IU" ? 50 : 1;

  return (
    <RNHostView matchContents>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          paddingVertical: 6,
        }}
      >
        <Pressable
          onPress={() => onChange(Math.max(1, amount - step))}
          style={{
            width: 40,
            height: 40,
            borderRadius: 999,
            borderWidth: 1,
            borderColor,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Minus size={18} color={iconColor} />
        </Pressable>
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: darkMode ? "#F5F5F5" : "#171717",
          }}
        >
          {amount} {unit}
        </Text>
        <Pressable
          onPress={() => onChange(amount + step)}
          style={{
            width: 40,
            height: 40,
            borderRadius: 999,
            borderWidth: 1,
            borderColor,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Plus size={18} color={iconColor} />
        </Pressable>
      </View>
    </RNHostView>
  );
}
