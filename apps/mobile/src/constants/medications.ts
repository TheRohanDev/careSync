import { Disc, Droplet, FlaskConical, Pill, Syringe } from "lucide-react-native";

export const MEDICINE_TYPES = [
  { key: "Tablet", Icon: Disc },
  { key: "Capsule", Icon: Pill },
  { key: "Liquid", Icon: FlaskConical },
  { key: "Drops", Icon: Droplet },
  { key: "Injection", Icon: Syringe },
] as const;

export const DOSAGE_UNITS = ["mg", "ml", "mcg", "IU", "drops"] as const;
export const REPEAT_OPTIONS = ["Daily", "Every 8h", "Every 12h", "Weekly"] as const;
export const SNOOZE_OPTIONS = ["5 min", "10 min", "15 min", "30 min"] as const;
export const RINGTONE_OPTIONS = [
  "System default",
  "Alarm tone",
  "Gentle chime",
  "Urgent beep",
] as const;

export type MedicineType = (typeof MEDICINE_TYPES)[number]["key"];
export type DosageUnit = (typeof DOSAGE_UNITS)[number];
export type RepeatOption = (typeof REPEAT_OPTIONS)[number];
export type SnoozeOption = (typeof SNOOZE_OPTIONS)[number];
export type RingtoneOption = (typeof RINGTONE_OPTIONS)[number];

export type Medication = {
  id: string;
  name: string;
  dosageAmount: number;
  dosageUnit: DosageUnit;
  type: MedicineType;
  timeIso: string;
  timeLabel: string;
  repeat: RepeatOption;
  taken: boolean;
};

export function getTypeIcon(type: MedicineType) {
  return MEDICINE_TYPES.find((t) => t.key === type)?.Icon ?? Pill;
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
}
