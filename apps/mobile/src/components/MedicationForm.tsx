import React, { useState } from "react";
import { Pressable, Text } from "react-native";
import {
  Button as ComposeButton,
  Card as ComposeCard,
  Column as ComposeColumn,
  FlowRow,
  OutlinedTextField,
  RNHostView,
  Row as ComposeRow,
  Spacer as ComposeSpacer,
  Text as ComposeText,
  useNativeState,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";
import { Clock } from "lucide-react-native";
import ChipGroup from "@/components/ChipGroup";
import DosageStepper from "@/components/DosageStepper";
import {
  DOSAGE_UNITS,
  DosageUnit,
  MEDICINE_TYPES,
  Medication,
  MedicineType,
  REPEAT_OPTIONS,
  RepeatOption,
  formatTime,
} from "@/constants/medications";

type MedicationFormProps = {
  darkMode: boolean;
  selectedDate: Date;
  onOpenTimePicker: () => void;
  onSave: (med: Medication) => void;
};

export default function MedicationForm({
  darkMode,
  selectedDate,
  onOpenTimePicker,
  onSave,
}: MedicationFormProps) {
  const [name, setName] = useState("");
  const [dosageAmount, setDosageAmount] = useState(100);
  const [dosageUnit, setDosageUnit] = useState<DosageUnit>("mg");
  const [medType, setMedType] = useState<MedicineType>("Tablet");
  const [repeat, setRepeat] = useState<RepeatOption>("Daily");
  const nativeNameState = useNativeState("");

  const iconColor = darkMode ? "#E5E5E5" : "#262626";
  const btnIconColor = darkMode ? "#171717" : "#FFFFFF";
  const borderColor = darkMode ? "#404040" : "#D4D4D4";
  const activeBg = darkMode ? "#F5F5F5" : "#171717";
  const activeFg = darkMode ? "#171717" : "#FFFFFF";

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onSave({
      id: Date.now().toString(),
      name: trimmed,
      dosageAmount,
      dosageUnit,
      type: medType,
      timeIso: selectedDate.toISOString(),
      timeLabel: formatTime(selectedDate),
      repeat,
      taken: false,
    });
  };

  return (
    <ComposeCard modifiers={[fillMaxWidth()]}>
      <ComposeColumn modifiers={[fillMaxWidth(), padding(16, 16, 16, 16)]}>
        <OutlinedTextField
          value={nativeNameState}
          onValueChange={setName}
          singleLine
          modifiers={[fillMaxWidth()]}
        >
          <OutlinedTextField.Label>
            <ComposeText>Medicine name</ComposeText>
          </OutlinedTextField.Label>
        </OutlinedTextField>

        <ComposeSpacer modifiers={[padding(0, 14, 0, 0)]} />
        <ComposeText style={{ typography: "labelMedium" }}>Type</ComposeText>
        <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />
        <FlowRow>
          {MEDICINE_TYPES.map(({ key, Icon }) => {
            const isSelected = medType === key;
            return (
              <RNHostView key={key} matchContents>
                <Pressable
                  onPress={() => setMedType(key)}
                  accessibilityLabel={key}
                  style={{
                    alignItems: "center",
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    marginRight: 8,
                    marginBottom: 8,
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: isSelected ? activeBg : borderColor,
                    backgroundColor: isSelected ? activeBg : "transparent",
                  }}
                >
                  <Icon size={20} color={isSelected ? activeFg : iconColor} />
                  <Text
                    style={{
                      marginTop: 4,
                      fontSize: 11,
                      fontWeight: isSelected ? "600" : "400",
                      color: isSelected ? activeFg : iconColor,
                    }}
                  >
                    {key}
                  </Text>
                </Pressable>
              </RNHostView>
            );
          })}
        </FlowRow>

        <ComposeSpacer modifiers={[padding(0, 10, 0, 0)]} />
        <DosageStepper
          amount={dosageAmount}
          unit={dosageUnit}
          darkMode={darkMode}
          onChange={setDosageAmount}
        />

        <ComposeSpacer modifiers={[padding(0, 10, 0, 0)]} />
        <ChipGroup
          options={DOSAGE_UNITS}
          selected={dosageUnit}
          onSelect={(u) => {
            setDosageUnit(u);
            setDosageAmount(
              u === "mg" || u === "IU" ? 100 : u === "mcg" ? 50 : 1,
            );
          }}
          darkMode={darkMode}
        />

        <ComposeSpacer modifiers={[padding(0, 10, 0, 0)]} />
        <ComposeButton onClick={onOpenTimePicker} modifiers={[fillMaxWidth()]}>
          <ComposeRow>
            <RNHostView matchContents>
              <Clock size={18} color={btnIconColor} />
            </RNHostView>
            <ComposeSpacer modifiers={[padding(6, 0, 0, 0)]} />
            <ComposeText>{formatTime(selectedDate)}</ComposeText>
          </ComposeRow>
        </ComposeButton>

        <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />
        <ChipGroup
          options={REPEAT_OPTIONS}
          selected={repeat}
          onSelect={setRepeat}
          darkMode={darkMode}
        />

        <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />
        <ComposeButton
          enabled={name.trim().length > 0}
          onClick={handleSave}
          modifiers={[fillMaxWidth()]}
        >
          <ComposeText>Save</ComposeText>
        </ComposeButton>
      </ComposeColumn>
    </ComposeCard>
  );
}
