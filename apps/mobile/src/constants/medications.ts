import { Disc, Droplet, FlaskConical, Pill, Syringe } from "lucide-react-native";

export const MEDICINE_TYPES = [
  { key: "Tablet", Icon: Disc },
  { key: "Capsule", Icon: Pill },
  { key: "Liquid", Icon: FlaskConical },
  { key: "Drops", Icon: Droplet },
  { key: "Injection", Icon: Syringe },
] as const;

export const DOSAGE_UNITS = ["mg", "ml", "mcg", "IU", "drops"] as const;
export const REPEAT_OPTIONS = ["Daily", "Selected days"] as const;
export const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export type WeekDay = (typeof WEEK_DAYS)[number];
export const TIMES_PER_DAY_OPTIONS = [
  "1 time",
  "2 times",
  "3 times",
  "4 times",
] as const;
export const GAP_OPTIONS = [
  "2 hrs",
  "4 hrs",
  "6 hrs",
  "8 hrs",
  "12 hrs",
] as const;
export const MEAL_OPTIONS = [
  "Before meal",
  "After meal",
  "With meal",
  "Anytime",
] as const;
export const SNOOZE_OPTIONS = ["5 min", "10 min", "15 min", "30 min"] as const;

export type MedicineType = (typeof MEDICINE_TYPES)[number]["key"];
export type DosageUnit = (typeof DOSAGE_UNITS)[number];
export type RepeatOption = (typeof REPEAT_OPTIONS)[number];
export type TimesPerDayOption = (typeof TIMES_PER_DAY_OPTIONS)[number];
export type GapOption = (typeof GAP_OPTIONS)[number];
export type MealOption = (typeof MEAL_OPTIONS)[number];
export type SnoozeOption = (typeof SNOOZE_OPTIONS)[number];
export type RingtoneOption = string;

export type Medication = {
  id: string;
  name: string;
  dosageAmount: number;
  dosageUnit: DosageUnit;
  type: MedicineType;
  timeIso: string;
  timeLabel: string;
  repeat: RepeatOption;
  selectedDays?: WeekDay[];
  timesPerDay?: TimesPerDayOption;
  gapHours?: GapOption;
  mealTiming?: MealOption;
  scheduleTimes?: string[];
  taken: boolean;
};

export function parseTimesPerDay(option: TimesPerDayOption): number {
  return parseInt(option, 10) || 1;
}

export function parseGapHours(option: GapOption): number {
  return parseInt(option, 10) || 8;
}

export function computeDoseTimes(
  startDate: Date,
  timesPerDay: TimesPerDayOption,
  gapOption: GapOption,
): string[] {
  const count = parseTimesPerDay(timesPerDay);
  const gapMs = parseGapHours(gapOption) * 60 * 60 * 1000;
  return Array.from({ length: count }, (_, idx) =>
    formatTime(new Date(startDate.getTime() + idx * gapMs)),
  );
}

export function getTypeIcon(type: MedicineType) {
  return MEDICINE_TYPES.find((t) => t.key === type)?.Icon ?? Pill;
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
}
