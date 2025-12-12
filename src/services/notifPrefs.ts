import AsyncStorage from "@react-native-async-storage/async-storage";

export type NotifTopic = "android" | "ios" | "both" | "none";

export type NotifPrefs = {
  enabled: boolean;
  topic: NotifTopic;
  askedPermission: boolean;
  lastNotifiedTs: number; // para detectar “nuevos” artículos
};

const KEY = "NOTIF_PREFS_V1";

const defaultPrefs: NotifPrefs = {
  enabled: false,
  topic: "both",
  askedPermission: false,
  lastNotifiedTs: 0,
};

export async function loadNotifPrefs(): Promise<NotifPrefs> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return defaultPrefs;
  try {
    return { ...defaultPrefs, ...(JSON.parse(raw) as Partial<NotifPrefs>) };
  } catch {
    return defaultPrefs;
  }
}

export async function saveNotifPrefs(prefs: NotifPrefs) {
  await AsyncStorage.setItem(KEY, JSON.stringify(prefs));
}
