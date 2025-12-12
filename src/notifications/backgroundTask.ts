import * as BackgroundFetch from "expo-background-fetch";
import * as Notifications from "expo-notifications";
import * as TaskManager from "expo-task-manager";

import { fetchArticles } from "../api/hackerNewsApi";
import { loadNotifPrefs, saveNotifPrefs } from "../services/notifPrefs";
import { HN_BG_TASK } from "./constants"; // ✅ AQUI

function matchesTopic(title: string, topic: "android" | "ios" | "both") {
  const t = title.toLowerCase();
  if (topic === "both") return t.includes("android") || t.includes("ios");
  return t.includes(topic);
}

TaskManager.defineTask(HN_BG_TASK, async () => {
  try {
    const prefs = await loadNotifPrefs();
    if (!prefs.enabled || prefs.topic === "none") {
      return BackgroundFetch.BackgroundFetchResult.NoData;
    }

    const articles = await fetchArticles();

    const topic = prefs.topic === "both" ? "both" : prefs.topic;

    const candidates = articles
      .filter((a) => matchesTopic(a.title ?? "", topic))
      .filter((a) => a.createdAtTs > (prefs.lastNotifiedTs || 0))
      .sort((a, b) => b.createdAtTs - a.createdAtTs);

    if (candidates.length === 0) {
      return BackgroundFetch.BackgroundFetchResult.NoData;
    }

    const newest = candidates[0];

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "New Hacker News article",
        body: newest.title,
        data: { url: newest.url },
      },
      trigger: null,
    });

    await saveNotifPrefs({ ...prefs, lastNotifiedTs: newest.createdAtTs });

    return BackgroundFetch.BackgroundFetchResult.NewData;
  } catch {
    return BackgroundFetch.BackgroundFetchResult.Failed;
  }
});
