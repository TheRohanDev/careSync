import { requireOptionalNativeModule } from "expo";

export type SystemRingtoneItem = {
  title: string;
  uri: string;
};

type RingtonePickResult = {
  uri: string | null;
  title: string;
} | null;

type SystemRingtoneNative = {
  listRingtones(): Promise<SystemRingtoneItem[]>;
  pickRingtone(currentUri?: string | null): Promise<RingtonePickResult>;
  playRingtone(uri?: string | null): void;
  stopRingtone(): void;
};

const Native = requireOptionalNativeModule<SystemRingtoneNative>("SystemRingtone");

export function isSystemRingtoneAvailable(): boolean {
  return Native != null;
}

export async function listSystemRingtones(): Promise<SystemRingtoneItem[]> {
  if (!Native) return [];
  return Native.listRingtones();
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
