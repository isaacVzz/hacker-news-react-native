import { Stack } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Provider, useDispatch } from "react-redux";
import { loadArticlesState, saveArticlesState } from "../src/services/storage";
import { RootState, store } from "../src/store";
import { hydrate } from "../src/store/articlesSlice";

function HydratedApp() {
  const dispatch = useDispatch();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    // 1) Cargar estado persistido al inicio
    (async () => {
      const persisted = await loadArticlesState();
      if (persisted && isMounted) {
        dispatch(hydrate(persisted));
      }
      if (isMounted) {
        setReady(true);
      }
    })();

    // 2) Suscribirse para guardar cambios
    const unsubscribe = store.subscribe(() => {
      const state: RootState = store.getState();
      saveArticlesState(state.articles);
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [dispatch]);

  if (!ready) {
    // Loader mientras se hidrata el estado desde AsyncStorage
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
        {/* Grupo de tabs */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* WebView del artículo */}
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
