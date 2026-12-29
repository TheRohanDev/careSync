import { createAudioPlayer, type AudioPlayer } from "expo-audio";
import {
  playSystemRingtone,
  stopSystemRingtone,
} from "../../modules/system-ringtone";

let activePlayer: AudioPlayer | null = null;

export function stopAlarmSound(): void {
  stopSystemRingtone();
  if (activePlayer) {
    try {
      activePlayer.pause();
      activePlayer.remove();
    } catch {
      // ignore release errors
    }
    activePlayer = null;
  }
}

export function playAlarmSound(
  _ringtone?: string,
  loop = false,
  customUri?: string | null,
): void {
  stopAlarmSound();

  // Play Android system ringtone (content:// or default alarm tone)
  if (!customUri || customUri.startsWith("content://")) {
    if (playSystemRingtone(customUri)) return;
  }

  // Play user-selected custom audio file (file://)
  if (customUri) {
    try {
      const player = createAudioPlayer({ uri: customUri });
      player.loop = loop;
      player.volume = 1.0;
      player.play();
      activePlayer = player;
    } catch {
      // ignore playback errors
    }
  }
}
