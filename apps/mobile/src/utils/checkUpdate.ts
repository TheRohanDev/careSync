import { Alert, Linking } from "react-native";

export const APP_VERSION = "0.3.0";
const RELEASES_API_URL =
  "https://api.github.com/repos/TheRohanDev/careSync/releases/latest";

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

export async function checkForUpdates(manual = false): Promise<void> {
  try {
    const response = await fetch(RELEASES_API_URL, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) {
      if (manual) {
        Alert.alert(
          "Update check failed",
          "Could not reach GitHub Releases. Please try again later.",
        );
      }
      return;
    }

    const release: GitHubRelease = await response.json();
    const latestTag = release.tag_name;
    if (!latestTag) {
      if (manual) {
        Alert.alert("Up to date", `You are on version ${APP_VERSION}.`);
      }
      return;
    }

    if (isNewerVersion(latestTag, APP_VERSION)) {
      const apkAsset = release.assets?.find((asset) =>
        asset.name.toLowerCase().endsWith(".apk"),
      );
      const downloadUrl = apkAsset?.browser_download_url ?? release.html_url;

      Alert.alert(
        "Update available",
        `CareSync ${latestTag} is available (you have ${APP_VERSION}).`,
        [
          { text: "Later", style: "cancel" },
          ...(downloadUrl
            ? [
                {
                  text: "Update now",
                  onPress: () => {
                    Linking.openURL(downloadUrl).catch(() => {});
                  },
                },
              ]
            : []),
        ],
      );
    } else if (manual) {
      Alert.alert("Up to date", `CareSync ${APP_VERSION} is the latest version.`);
    }
  } catch {
    if (manual) {
      Alert.alert(
        "Update check failed",
        "No internet connection. Please try again later.",
      );
    }
  }
}
