import { Alert, Linking } from "react-native";

export const APP_VERSION = "0.6.3";
const RELEASES_API_URL =
  "https://api.github.com/repos/TheRohanDev/careSync/releases/latest";

export type UpdateCheckResult = {
  title: string;
  message: string;
  downloadUrl?: string;
};

type GitHubAsset = {
  name: string;
  browser_download_url: string;
};

type GitHubRelease = {
  tag_name?: string;
  html_url?: string;
  body?: string;
  assets?: GitHubAsset[];
};

function parseVersion(tag: string): number[] {
  return tag
    .replace(/^v/i, "")
    .split(".")
    .map((part) => parseInt(part, 10) || 0);
}

function isNewerVersion(latest: string, current: string): boolean {
  const a = parseVersion(latest);
  const b = parseVersion(current);
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    const av = a[i] ?? 0;
    const bv = b[i] ?? 0;
    if (av > bv) return true;
    if (av < bv) return false;
  }
  return false;
}

export async function checkForUpdates(
  showNativeAlert = false,
): Promise<UpdateCheckResult | null> {
  try {
    const response = await fetch(RELEASES_API_URL, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) {
      return {
        title: "Update check failed",
        message: "Could not reach GitHub Releases. Please try again later.",
      };
    }

    const release: GitHubRelease = await response.json();
    const latestTag = release.tag_name;
    if (!latestTag || !isNewerVersion(latestTag, APP_VERSION)) {
      return null;
    }

    const apkAsset = release.assets?.find((asset) =>
      asset.name.toLowerCase().endsWith(".apk"),
    );
    const downloadUrl = apkAsset?.browser_download_url ?? release.html_url;

    const shortNotes = release.body
      ?.replace(/[#*`]/g, "")
      .trim()
      .slice(0, 240);
    const message = shortNotes
      ? `CareSync ${latestTag} is available (you have ${APP_VERSION}).\n\n${shortNotes}${release.body && release.body.trim().length > 240 ? "…" : ""}`
      : `CareSync ${latestTag} is available (you have ${APP_VERSION}).`;

    if (showNativeAlert && downloadUrl) {
      Alert.alert("Update available", message, [
        { text: "Later", style: "cancel" },
        {
          text: "Update now",
          onPress: () => {
            Linking.openURL(downloadUrl).catch(() => {});
          },
        },
      ]);
    }

    return {
      title: "Update available",
      message,
      downloadUrl,
    };
  } catch {
    return {
      title: "Update check failed",
      message: "No internet connection. Please try again later.",
    };
  }
}
