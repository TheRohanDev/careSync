import React, { useState } from "react";
import {
  Button as ComposeButton,
  Card as ComposeCard,
  Column as ComposeColumn,
  FilterChip,
  FlowRow,
  HorizontalDivider,
  OutlinedTextField,
  RNHostView,
  Row as ComposeRow,
  Spacer as ComposeSpacer,
  Text as ComposeText,
  useNativeState,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";
import { Clock } from "lucide-react-native";
import DropdownSelect from "@/components/DropdownSelect";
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
  initialMedication?: Medication | null;
  onOpenTimePicker: () => void;
  onSave: (med: Medication) => void;
};

export default function MedicationForm({
  darkMode,
  selectedDate,
  initialMedication,
  onOpenTimePicker,
  onSave,
}: MedicationFormProps) {
  const [name, setName] = useState(initialMedication?.name ?? "");
  const [dosageAmount, setDosageAmount] = useState(
    initialMedication?.dosageAmount ?? 100,
  );
  const [dosageUnit, setDosageUnit] = useState<DosageUnit>(
    initialMedication?.dosageUnit ?? "mg",
  );
  const [medType, setMedType] = useState<MedicineType>(
    initialMedication?.type ?? "Tablet",
  );
  const [repeat, setRepeat] = useState<RepeatOption>(
    initialMedication?.repeat ?? "Daily",
  );
  const nativeNameState = useNativeState(initialMedication?.name ?? "");

  const iconColor = darkMode ? "#E5E5E5" : "#262626";
  const btnIconColor = darkMode ? "#171717" : "#FFFFFF";

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onSave({
      id: initialMedication?.id ?? Date.now().toString(),
      name: trimmed,
      dosageAmount,
      dosageUnit,
      type: medType,
      timeIso: selectedDate.toISOString(),
      timeLabel: formatTime(selectedDate),
      repeat,
      taken: initialMedication?.taken ?? false,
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
        <ComposeSpacer modifiers={[padding(0, 6, 0, 0)]} />
        <FlowRow>
          {MEDICINE_TYPES.map(({ key, Icon }) => {
            const isSelected = medType === key;
            return (
              <FilterChip
                key={key}
                selected={isSelected}
                onClick={() => setMedType(key)}
                modifiers={[padding(0, 0, 8, 4)]}
              >
                <FilterChip.LeadingIcon>
                  <RNHostView matchContents>
                    <Icon size={16} color={iconColor} />
                  </RNHostView>
                </FilterChip.LeadingIcon>
                <FilterChip.Label>
                  <ComposeText>{key}</ComposeText>
                </FilterChip.Label>
              </FilterChip>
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

        <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />
        <DropdownSelect
          label="Unit"
          options={DOSAGE_UNITS}
          selected={dosageUnit}
          darkMode={darkMode}
          onSelect={(u) => {
            setDosageUnit(u);
            setDosageAmount(
              u === "mg" || u === "IU" ? 100 : u === "mcg" ? 50 : 1,
            );
          }}
        />
        <HorizontalDivider />
        <DropdownSelect
          label="Repeat"
          options={REPEAT_OPTIONS}
          selected={repeat}
          darkMode={darkMode}
          onSelect={setRepeat}
        />

        <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />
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
        <ComposeButton
          enabled={name.trim().length > 0}
          onClick={handleSave}
          modifiers={[fillMaxWidth()]}
        >
          <ComposeText>{initialMedication ? "Update" : "Save"}</ComposeText>
        </ComposeButton>
      </ComposeColumn>
    </ComposeCard>
  );
}
