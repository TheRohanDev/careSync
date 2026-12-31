import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  View,
  Text,
  Pressable,
  ScrollView,
  Switch,
  Vibration,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as DocumentPicker from "expo-document-picker";
import {
  AlertDialog,
  BasicAlertDialog,
  Button as ComposeButton,
  Card as ComposeCard,
  Column as ComposeColumn,
  HorizontalDivider,
  Host,
  IconButton,
  ListItem as ComposeListItem,
  RadioButton,
  RNHostView,
  Row as ComposeRow,
  Spacer as ComposeSpacer,
  Switch as ComposeSwitch,
  Text as ComposeText,
  TextButton,
} from "@expo/ui/jetpack-compose";
import { clickable, fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";
import {
  Bell,
  ChevronRight,
  HelpCircle,
  LockKeyhole,
  Moon,
  Play,
} from "lucide-react-native";
import Card from "@/components/Card";
import DropdownSelect from "@/components/DropdownSelect";
import OptionSlider from "@/components/OptionSlider";
import SectionHeader from "@/components/SectionHeader";
import {
  RingtoneOption,
  SNOOZE_OPTIONS,
  SnoozeOption,
} from "@/constants/medications";
import { checkForUpdates } from "@/utils/checkUpdate";
import { playAlarmSound, stopAlarmSound } from "@/utils/sound";
import {
  type SystemRingtoneItem,
  isSystemRingtoneAvailable,
  listSystemRingtones,
  pickSystemRingtone,
} from "../../modules/system-ringtone";

type ThemeMode = "system" | "light" | "dark";

const THEME_LABELS = ["System", "Light", "Dark"] as const;
type ThemeLabel = (typeof THEME_LABELS)[number];

const MODE_TO_LABEL: Record<ThemeMode, ThemeLabel> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

const LABEL_TO_MODE: Record<ThemeLabel, ThemeMode> = {
  System: "system",
  Light: "light",
  Dark: "dark",
};

type SettingsScreenProps = {
  darkMode: boolean;
  themeMode: ThemeMode;
  onThemeModeChange: (mode: ThemeMode) => void;
};

const STORAGE_KEY_ALARM = "@caresync/alarm_settings";

type AlarmSettings = {
  notifications: boolean;
  soundEnabled: boolean;
  vibrateEnabled: boolean;
  snooze: SnoozeOption;
  ringtone: RingtoneOption;
  customRingtoneUri?: string | null;
  customRingtoneName?: string | null;
};

const DEFAULT_SETTINGS: AlarmSettings = {
  notifications: true,
  soundEnabled: true,
  vibrateEnabled: true,
  snooze: "10 min",
  ringtone: "System default",
  customRingtoneUri: null,
  customRingtoneName: null,
};

export default function SettingsScreen({
  darkMode,
  themeMode,
  onThemeModeChange,
}: SettingsScreenProps) {
  const [settings, setSettings] = useState<AlarmSettings>(DEFAULT_SETTINGS);
  const [checkingUpdate, setCheckingUpdate] = useState(false);
  const [updateDialog, setUpdateDialog] = useState<{
    title: string;
    message: string;
    downloadUrl?: string;
  } | null>(null);
  const [ringtoneDialogOpen, setRingtoneDialogOpen] = useState(false);
  const [systemRingtones, setSystemRingtones] = useState<SystemRingtoneItem[]>(
    [],
  );

  const openSystemRingtoneList = async () => {
    if (!isSystemRingtoneAvailable()) return;
    const list = await listSystemRingtones();
    if (list.length > 0) {
      setSystemRingtones(list);
      setRingtoneDialogOpen(true);
    } else {
      const picked = await pickSystemRingtone(settings.customRingtoneUri);
      if (picked?.uri) {
        updateSettings({
          ringtone: picked.title,
          customRingtoneUri: picked.uri,
          customRingtoneName: picked.title,
        });
        playAlarmSound(picked.title, false, picked.uri);
      }
    }
  };

  const handleCheckUpdate = async () => {
    if (checkingUpdate) return;
    setCheckingUpdate(true);
    try {
      const result = await checkForUpdates(false);
      if (result) {
        setUpdateDialog(result);
      } else {
        setUpdateDialog({
          title: "Up to date",
          message: "You are already on the latest version of CareSync.",
        });
      }
    } finally {
      setCheckingUpdate(false);
    }
  };

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY_ALARM).then((raw) => {
      if (raw) {
        try {
          setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(raw) });
        } catch {
          // ignore malformed data
        }
      }
    });
  }, []);

  const updateSettings = (patch: Partial<AlarmSettings>) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    AsyncStorage.setItem(STORAGE_KEY_ALARM, JSON.stringify(next)).catch(
      () => {},
    );
  };

  if (Platform.OS === "android") {
    return (
      <ScrollView className="flex-1 bg-background">
        <Host
          matchContents={{ vertical: true }}
          colorScheme={darkMode ? "dark" : "light"}
        >
          <ComposeColumn modifiers={[fillMaxWidth(), padding(20, 20, 20, 28)]}>
            <ComposeText style={{ typography: "headlineMedium" }}>
              Settings
            </ComposeText>
            <ComposeSpacer modifiers={[padding(0, 16, 0, 0)]} />

            {/* Reminder & Alarm */}
            <ComposeText style={{ typography: "titleMedium" }}>
              Reminder & alarm
            </ComposeText>
            <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />
            <ComposeCard modifiers={[fillMaxWidth()]}>
              <ComposeColumn modifiers={[fillMaxWidth()]}>
                <ComposeListItem modifiers={[fillMaxWidth()]}>
                  <ComposeListItem.HeadlineContent>
                    <ComposeText style={{ typography: "titleSmall" }}>
                      Notifications
                    </ComposeText>
                  </ComposeListItem.HeadlineContent>
                  <ComposeListItem.SupportingContent>
                    <ComposeText style={{ typography: "bodySmall" }}>
                      Medication reminders
                    </ComposeText>
                  </ComposeListItem.SupportingContent>
                  <ComposeListItem.TrailingContent>
                    <ComposeSwitch
                      value={settings.notifications}
                      onCheckedChange={(v) =>
                        updateSettings({ notifications: v })
                      }
                    />
                  </ComposeListItem.TrailingContent>
                </ComposeListItem>
                <HorizontalDivider modifiers={[padding(16, 0, 16, 0)]} />
                <ComposeListItem modifiers={[fillMaxWidth()]}>
                  <ComposeListItem.HeadlineContent>
                    <ComposeText style={{ typography: "titleSmall" }}>
                      Alarm sound
                    </ComposeText>
                  </ComposeListItem.HeadlineContent>
                  <ComposeListItem.SupportingContent>
                    <ComposeText style={{ typography: "bodySmall" }}>
                      Play ringtone for reminders
                    </ComposeText>
                  </ComposeListItem.SupportingContent>
                  <ComposeListItem.TrailingContent>
                    <ComposeSwitch
                      value={settings.soundEnabled}
                      onCheckedChange={(v) =>
                        updateSettings({ soundEnabled: v })
                      }
                    />
                  </ComposeListItem.TrailingContent>
                </ComposeListItem>
                <HorizontalDivider modifiers={[padding(16, 0, 16, 0)]} />
                <ComposeListItem modifiers={[fillMaxWidth()]}>
                  <ComposeListItem.HeadlineContent>
                    <ComposeText style={{ typography: "titleSmall" }}>
                      Vibration
                    </ComposeText>
                  </ComposeListItem.HeadlineContent>
                  <ComposeListItem.SupportingContent>
                    <ComposeText style={{ typography: "bodySmall" }}>
                      Vibrate when reminder triggers
                    </ComposeText>
                  </ComposeListItem.SupportingContent>
                  <ComposeListItem.TrailingContent>
                    <ComposeSwitch
                      value={settings.vibrateEnabled}
                      onCheckedChange={(v) =>
                        updateSettings({ vibrateEnabled: v })
                      }
                    />
                  </ComposeListItem.TrailingContent>
                </ComposeListItem>
                <HorizontalDivider modifiers={[padding(16, 0, 16, 0)]} />
                <OptionSlider
                  label="Snooze duration"
                  options={SNOOZE_OPTIONS}
                  selected={settings.snooze}
                  onSelect={(v) => updateSettings({ snooze: v })}
                />
                {settings.soundEnabled && (
                  <>
                    <HorizontalDivider modifiers={[padding(16, 0, 16, 0)]} />
                    <ComposeListItem modifiers={[fillMaxWidth()]}>
                      <ComposeListItem.HeadlineContent>
                        <ComposeText style={{ typography: "titleSmall" }}>
                          System ringtone
                        </ComposeText>
                      </ComposeListItem.HeadlineContent>
                      <ComposeListItem.SupportingContent>
                        <ComposeText style={{ typography: "bodySmall" }}>
                          {settings.customRingtoneName ?? "System default"}
                        </ComposeText>
                      </ComposeListItem.SupportingContent>
                    </ComposeListItem>
                    <ComposeRow
                      horizontalArrangement="spaceBetween"
                      verticalAlignment="center"
                      modifiers={[fillMaxWidth(), padding(16, 4, 16, 12)]}
                    >
                      <ComposeButton onClick={openSystemRingtoneList}>
                        <ComposeText>System</ComposeText>
                      </ComposeButton>
                      <ComposeSpacer modifiers={[padding(8, 0, 0, 0)]} />
                      <ComposeButton
                        onClick={async () => {
                          const result = await DocumentPicker.getDocumentAsync({
                            type: "audio/*",
                            copyToCacheDirectory: true,
                          });
                          if (!result.canceled && result.assets[0]) {
                            const asset = result.assets[0];
                            updateSettings({
                              ringtone: asset.name,
                              customRingtoneUri: asset.uri,
                              customRingtoneName: asset.name,
                            });
                            playAlarmSound(asset.name, false, asset.uri);
                          }
                        }}
                      >
                        <ComposeText>Custom</ComposeText>
                      </ComposeButton>
                    </ComposeRow>
                    {ringtoneDialogOpen && (
                      <BasicAlertDialog
                        onDismissRequest={() => {
                          stopAlarmSound();
                          setRingtoneDialogOpen(false);
                        }}
                        properties={{
                          dismissOnBackPress: true,
                          dismissOnClickOutside: true,
                        }}
                      >
                        <ComposeCard modifiers={[fillMaxWidth()]}>
                          <ComposeColumn
                            modifiers={[fillMaxWidth(), padding(16, 16, 16, 16)]}
                          >
                            <ComposeText style={{ typography: "titleMedium" }}>
                              System ringtones
                            </ComposeText>
                            <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />
                            {systemRingtones.slice(0, 12).map((item) => {
                              const isSelected =
                                settings.customRingtoneUri === item.uri;
                              const pickItem = () => {
                                stopAlarmSound();
                                updateSettings({
                                  ringtone: item.title,
                                  customRingtoneUri: item.uri,
                                  customRingtoneName: item.title,
                                });
                                setRingtoneDialogOpen(false);
                              };
                              return (
                                <ComposeRow
                                  key={item.uri}
                                  verticalAlignment="center"
                                  modifiers={[
                                    fillMaxWidth(),
                                    clickable(pickItem),
                                    padding(0, 2, 0, 2),
                                  ]}
                                >
                                  <RadioButton
                                    selected={isSelected}
                                    onClick={pickItem}
                                  />
                                  <ComposeSpacer
                                    modifiers={[padding(4, 0, 0, 0)]}
                                  />
                                  <ComposeText
                                    style={{ typography: "bodyMedium" }}
                                  >
                                    {item.title}
                                  </ComposeText>
                                  <IconButton
                                    onClick={() =>
                                      playAlarmSound(
                                        item.title,
                                        false,
                                        item.uri,
                                      )
                                    }
                                  >
                                    <RNHostView matchContents>
                                      <Play
                                        size={16}
                                        color={darkMode ? "#F5F5F5" : "#1F1F2E"}
                                      />
                                    </RNHostView>
                                  </IconButton>
                                </ComposeRow>
                              );
                            })}
                          </ComposeColumn>
                        </ComposeCard>
                      </BasicAlertDialog>
                    )}
                  </>
                )}
              </ComposeColumn>
            </ComposeCard>

            <ComposeSpacer modifiers={[padding(0, 16, 0, 0)]} />

            {/* Appearance */}
            <ComposeText style={{ typography: "titleMedium" }}>
              Appearance
            </ComposeText>
            <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />
            <ComposeCard modifiers={[fillMaxWidth()]}>
              <DropdownSelect
                label="Theme"
                options={THEME_LABELS}
                selected={MODE_TO_LABEL[themeMode]}
                darkMode={darkMode}
                onSelect={(label) => onThemeModeChange(LABEL_TO_MODE[label])}
              />
            </ComposeCard>

            <ComposeSpacer modifiers={[padding(0, 16, 0, 0)]} />
            <ComposeButton
              enabled={!checkingUpdate}
              onClick={handleCheckUpdate}
              modifiers={[fillMaxWidth()]}
            >
              <ComposeRow verticalAlignment="center">
                {checkingUpdate && (
                  <>
                    <RNHostView matchContents>
                      <ActivityIndicator
                        size="small"
                        color={darkMode ? "#171717" : "#FFFFFF"}
                      />
                    </RNHostView>
                    <ComposeSpacer modifiers={[padding(8, 0, 0, 0)]} />
                  </>
                )}
                <ComposeText>
                  {checkingUpdate
                    ? "Checking for updates..."
                    : "Check for updates"}
                </ComposeText>
              </ComposeRow>
            </ComposeButton>
            <ComposeSpacer modifiers={[padding(0, 12, 0, 0)]} />
            <ComposeText style={{ typography: "labelSmall" }}>
              CareSync · Version 0.6.5
            </ComposeText>
            {updateDialog && (
              <AlertDialog onDismissRequest={() => setUpdateDialog(null)}>
                <AlertDialog.Title>
                  <ComposeText>{updateDialog.title}</ComposeText>
                </AlertDialog.Title>
                <AlertDialog.Text>
                  <ComposeText>{updateDialog.message}</ComposeText>
                </AlertDialog.Text>
                <AlertDialog.DismissButton>
                  <TextButton onClick={() => setUpdateDialog(null)}>
                    <ComposeText>
                      {updateDialog.downloadUrl ? "Cancel" : "OK"}
                    </ComposeText>
                  </TextButton>
                </AlertDialog.DismissButton>
                {updateDialog.downloadUrl && (
                  <AlertDialog.ConfirmButton>
                    <TextButton
                      onClick={() => {
                        const url = updateDialog.downloadUrl;
                        setUpdateDialog(null);
                        if (url) {
                          import("react-native").then(({ Linking }) =>
                            Linking.openURL(url).catch(() => {}),
                          );
                        }
                      }}
                    >
                      <ComposeText>Update now</ComposeText>
                    </TextButton>
                  </AlertDialog.ConfirmButton>
                )}
              </AlertDialog>
            )}
          </ComposeColumn>
        </Host>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      className="flex-1"
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingTop: 24,
        paddingBottom: 28,
      }}
    >
      <Text className="mb-5 text-2xl font-bold text-foreground">Settings</Text>

      <SectionHeader
        title="Preferences"
        subtitle="Make CareSync work the way you do"
        className="mb-4"
      />
      <Card padding="none" className="mb-7 overflow-hidden">
        <View className="flex-row items-center p-4">
          <View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Bell className="h-5 w-5 text-primary" />
          </View>
          <View className="flex-1">
            <Text className="font-semibold text-foreground">Notifications</Text>
            <Text className="mt-1 text-xs text-muted-foreground">
              Medication and appointment reminders
            </Text>
          </View>
          <Switch
            value={settings.notifications}
            onValueChange={(v) => updateSettings({ notifications: v })}
          />
        </View>
        <View className="mx-4 h-px bg-border" />
        <View className="flex-row items-center p-4">
          <View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-secondary">
            <Moon className="h-5 w-5 text-foreground" />
          </View>
          <View className="flex-1">
            <Text className="font-semibold text-foreground">Dark mode</Text>
            <Text className="mt-1 text-xs text-muted-foreground">
              Use a darker appearance
            </Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={(enabled) =>
              onThemeModeChange(enabled ? "dark" : "light")
            }
          />
        </View>
      </Card>

      <SectionHeader title="Support & privacy" className="mb-4" />
      <Card padding="none" className="overflow-hidden">
        {[
          {
            title: "Privacy policy",
            detail: "How we protect your information",
            icon: LockKeyhole,
          },
          {
            title: "Help & support",
            detail: "Get help with CareSync",
            icon: HelpCircle,
          },
        ].map(({ title, detail, icon: Icon }, index) => (
          <React.Fragment key={title}>
            <Pressable className="flex-row items-center p-4">
              <View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-secondary">
                <Icon className="h-5 w-5 text-muted-foreground" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-foreground">{title}</Text>
                <Text className="mt-1 text-xs text-muted-foreground">
                  {detail}
                </Text>
              </View>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </Pressable>
            {index === 0 && <View className="mx-4 h-px bg-border" />}
          </React.Fragment>
        ))}
      </Card>
      <Text className="mt-6 text-center text-xs text-muted-foreground">
        CareSync · Version 0.6.5
      </Text>
    </ScrollView>
  );
}
