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
import OptionSlider from "@/components/OptionSlider";
import {
  DOSAGE_UNITS,
  DosageUnit,
  GAP_OPTIONS,
  GapOption,
  MEAL_OPTIONS,
  MealOption,
  MEDICINE_TYPES,
  Medication,
  MedicineType,
  REPEAT_OPTIONS,
  RepeatOption,
  TIMES_PER_DAY_OPTIONS,
  TimesPerDayOption,
  WEEK_DAYS,
  WeekDay,
  computeDoseTimes,
  formatTime,
  parseTimesPerDay,
} from "@/constants/medications";
import { getThemeColors } from "@/constants/theme";
import { Pressable, Text, View } from "react-native";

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
  const [selectedDays, setSelectedDays] = useState<WeekDay[]>(
    initialMedication?.selectedDays ?? ["Mon", "Wed", "Fri"],
  );
  const [timesPerDay, setTimesPerDay] = useState<TimesPerDayOption>(
    initialMedication?.timesPerDay ?? "1 time",
  );
  const [gapHours, setGapHours] = useState<GapOption>(
    initialMedication?.gapHours ?? "8 hrs",
  );
  const [mealTiming, setMealTiming] = useState<MealOption>(
    initialMedication?.mealTiming ?? "After meal",
  );
  const nativeNameState = useNativeState(initialMedication?.name ?? "");

  const iconColor = darkMode ? "#E5E5E5" : "#262626";
  const btnIconColor = darkMode ? "#171717" : "#FFFFFF";
  const scheduleTimes = computeDoseTimes(selectedDate, timesPerDay, gapHours);
  const showGap = parseTimesPerDay(timesPerDay) > 1;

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
      selectedDays: repeat === "Selected days" ? selectedDays : undefined,
      timesPerDay,
      gapHours: showGap ? gapHours : undefined,
      mealTiming,
      scheduleTimes,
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
        {repeat === "Selected days" && (
          <>
            <ComposeSpacer modifiers={[padding(0, 8, 0, 4)]} />
            <RNHostView matchContents>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  width: "100%",
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                }}
              >
                {WEEK_DAYS.map((day) => {
                  const isSelected = selectedDays.includes(day);
                  const colors = getThemeColors(darkMode);
                  return (
                    <Pressable
                      key={day}
                      onPress={() => {
                        setSelectedDays((prev) =>
                          prev.includes(day)
                            ? prev.length > 1
                              ? prev.filter((d) => d !== day)
                              : prev
                            : [...prev, day],
                        );
                      }}
                      accessibilityLabel={day}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 999,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: isSelected
                          ? colors.primary
                          : "transparent",
                        borderWidth: 1,
                        borderColor: isSelected ? colors.primary : colors.subtle,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 13,
                          fontWeight: "700",
                          color: isSelected ? colors.onPrimary : colors.text,
                        }}
                      >
                        {day[0]}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </RNHostView>
          </>
        )}
        <HorizontalDivider />
        <OptionSlider
          label="Times per day"
          options={TIMES_PER_DAY_OPTIONS}
          selected={timesPerDay}
          onSelect={setTimesPerDay}
        />
        {showGap && (
          <>
            <HorizontalDivider />
            <OptionSlider
              label="Gap between doses"
              options={GAP_OPTIONS}
              selected={gapHours}
              onSelect={setGapHours}
            />
          </>
        )}
        <HorizontalDivider />
        <DropdownSelect
          label="Meal timing"
          options={MEAL_OPTIONS}
          selected={mealTiming}
          darkMode={darkMode}
          onSelect={setMealTiming}
        />

        <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />
        <ComposeButton onClick={onOpenTimePicker} modifiers={[fillMaxWidth()]}>
          <ComposeRow>
            <RNHostView matchContents>
              <Clock size={18} color={btnIconColor} />
            </RNHostView>
            <ComposeSpacer modifiers={[padding(6, 0, 0, 0)]} />
            <ComposeText>
              {showGap
                ? `First dose: ${formatTime(selectedDate)}`
                : formatTime(selectedDate)}
            </ComposeText>
          </ComposeRow>
        </ComposeButton>
        {showGap && (
          <>
            <ComposeSpacer modifiers={[padding(0, 6, 0, 0)]} />
            <ComposeText style={{ typography: "bodySmall" }}>
              {`Schedule: ${scheduleTimes.join(" · ")}`}
            </ComposeText>
          </>
        )}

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
