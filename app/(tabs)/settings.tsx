import * as Notifications from "expo-notifications";
import React, { useEffect, useState } from "react";
import { Alert, Pressable, Switch, Text, View } from "react-native";
import {
  loadNotifPrefs,
  NotifPrefs,
  NotifTopic,
  saveNotifPrefs,
} from "../../src/services/notifPrefs";

const topics: { label: string; value: NotifTopic }[] = [
  { label: "Both", value: "both" },
  { label: "Android only", value: "android" },
  { label: "iOS only", value: "ios" },
  { label: "None", value: "none" },
];

export default function SettingsScreen() {
  const [prefs, setPrefs] = useState<NotifPrefs | null>(null);

  useEffect(() => {
    (async () => setPrefs(await loadNotifPrefs()))();
  }, []);

  if (!prefs) return null;

  const update = async (next: NotifPrefs) => {
    setPrefs(next);
    await saveNotifPrefs(next);
  };

  const requestPermission = async () => {
    Alert.alert(
      "Notifications",
      "We use notifications to alert you about new Hacker News articles that match your interests. You can disable this anytime.",
      [
        {
          text: "Not now",
          style: "cancel",
          onPress: async () => {
            await update({ ...prefs, askedPermission: true, enabled: false });
          },
        },
        {
          text: "Allow",
          onPress: async () => {
            const res = await Notifications.requestPermissionsAsync();
            await update({
              ...prefs,
              askedPermission: true,
              enabled: res.status === "granted",
            });
          },
        },
      ]
    );
  };

  return (
    <View style={{ flex: 1, padding: 16, gap: 14 }}>
      <Text style={{ fontSize: 18, fontWeight: "700" }}>Notifications</Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text>Enable notifications</Text>
        <Switch
          value={prefs.enabled}
          onValueChange={async (v) => {
            if (v) {
              const perm = await Notifications.getPermissionsAsync();

              if (perm.status !== "granted") {
                await requestPermission();
                return;
              }
            }

            await update({ ...prefs, enabled: v });
          }}
        />
      </View>

      <Text style={{ marginTop: 8, fontWeight: "600" }}>Topic</Text>

      {topics.map((t) => (
        <Pressable
          key={t.value}
          onPress={() => prefs.enabled && update({ ...prefs, topic: t.value })}
          style={{
            paddingVertical: 10,
            paddingHorizontal: 12,
            borderWidth: 1,
            borderColor: prefs.topic === t.value ? "#333" : "#ccc",
            borderRadius: 8,
          }}
        >
          <Text>{t.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}
