import "../src/notifications/backgroundTask"; // ✅ IMPORTANTE: ejecuta defineTask

import * as BackgroundFetch from "expo-background-fetch";
import * as Notifications from "expo-notifications";
import { Stack, router } from "expo-router";
import * as TaskManager from "expo-task-manager";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Provider, useDispatch } from "react-redux";

import { HN_BG_TASK } from "../src/notifications/constants";
import { loadNotifPrefs, saveNotifPrefs } from "../src/services/notifPrefs";
import { loadArticlesState, saveArticlesState } from "../src/services/storage";
import { RootState, store } from "../src/store";
import { hydrate } from "../src/store/articlesSlice";

function HydratedApp() {
  const dispatch = useDispatch();
  const [ready, setReady] = useState(false);

  // 1) Listener: tap en notificación -> abrir artículo
  useEffect(() => {
    const sub = Notifications.addNotificationResponseReceivedListener(
      (resp) => {
        const url = resp.notification.request.content.data?.url as
          | string
          | undefined;

        if (typeof url === "string" && url.length > 0) {
          router.navigate(`/article/${encodeURIComponent(url)}`);
        }
      }
    );

    return () => sub.remove();
  }, []);

  // 2) Hydrate + persist Redux + registrar BackgroundFetch
  useEffect(() => {
    let isMounted = true;

    // A) Registrar background fetch (una sola vez)
    (async () => {
      const status = await BackgroundFetch.getStatusAsync();

      if (status === BackgroundFetch.BackgroundFetchStatus.Available) {
        if (!HN_BG_TASK || HN_BG_TASK.trim().length === 0) {
          console.warn("HN_BG_TASK invalid:", HN_BG_TASK);
          return;
        }

        const isRegistered = await TaskManager.isTaskRegisteredAsync(
          HN_BG_TASK
        );

        if (!isRegistered) {
          await BackgroundFetch.registerTaskAsync(HN_BG_TASK, {
            minimumInterval: 15 * 60, // 15 min (el OS decide)
            stopOnTerminate: false,
            startOnBoot: true,
          });
        }
      }
    })();

    // B) Hydrate desde AsyncStorage al iniciar
    (async () => {
      const persisted = await loadArticlesState();
      if (persisted && isMounted) {
        dispatch(hydrate(persisted));
      }
      if (isMounted) {
        setReady(true);
      }
    })();

    // C) Persistir cambios del store
    const unsubscribe = store.subscribe(() => {
      const state: RootState = store.getState();
      saveArticlesState(state.articles);
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [dispatch]);

  // 3) Prompt de “first launch” (solo cuando ya está listo el router)
  useEffect(() => {
    if (!ready) return;

    let alive = true;

    (async () => {
      const prefs = await loadNotifPrefs();
      if (!alive || prefs.askedPermission) return;

      Alert.alert(
        "Notifications",
        "Enable notifications to get alerts for new Android/iOS Hacker News articles. You can change this anytime in Settings.",
        [
          {
            text: "Not now",
            style: "cancel",
            onPress: async () => {
              await saveNotifPrefs({ ...prefs, askedPermission: true });
            },
          },
          {
            text: "Go to Settings",
            onPress: async () => {
              await saveNotifPrefs({ ...prefs, askedPermission: true });
              router.navigate("/(tabs)/settings");
            },
          },
        ]
      );
    })();

    return () => {
      alive = false;
    };
  }, [ready]);

  if (!ready) {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator />
        </View>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="article/[url]" options={{ title: "Article" }} />
      </Stack>
    </GestureHandlerRootView>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <HydratedApp />
    </Provider>
  );
}
