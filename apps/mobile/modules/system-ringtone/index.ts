import { requireOptionalNativeModule } from "expo";

type RingtonePickResult = {
  uri: string | null;
  title: string;
} | null;

type SystemRingtoneNative = {
  pickRingtone(currentUri?: string | null): Promise<RingtonePickResult>;
  playRingtone(uri?: string | null): void;
  stopRingtone(): void;
};

const Native = requireOptionalNativeModule<SystemRingtoneNative>("SystemRingtone");

export function isSystemRingtoneAvailable(): boolean {
  return Native != null;
}

export async function pickSystemRingtone(
  currentUri?: string | null,
): Promise<RingtonePickResult> {
  if (!Native) return null;
  return Native.pickRingtone(currentUri ?? null);
}

export function playSystemRingtone(uri?: string | null): boolean {
  if (!Native) return false;
  Native.playRingtone(uri ?? null);
  return true;
}

export function stopSystemRingtone(): void {
  Native?.stopRingtone();
}
