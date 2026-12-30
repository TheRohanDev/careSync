import { requireOptionalNativeModule } from "expo";

type AlarmSchedulerNative = {
  scheduleAlarm(
    medId: string,
    medName: string,
    medDosage: string,
    triggerAtMs: number,
    ringtoneUri?: string | null,
  ): boolean;
  cancelAlarm(medId: string): void;
  requestIgnoreBatteryOptimizations(): void;
};

const Native = requireOptionalNativeModule<AlarmSchedulerNative>("AlarmScheduler");

export function scheduleNativeAlarm(
  medId: string,
  medName: string,
  medDosage: string,
  triggerAtMs: number,
  ringtoneUri?: string | null,
): boolean {
  if (!Native) return false;
  return Native.scheduleAlarm(
    medId,
    medName,
    medDosage,
    triggerAtMs,
    ringtoneUri ?? null,
  );
}

export function cancelNativeAlarm(medId: string): void {
  Native?.cancelAlarm(medId);
}

export function requestIgnoreBatteryOptimizations(): void {
  Native?.requestIgnoreBatteryOptimizations();
}
