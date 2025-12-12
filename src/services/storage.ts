import AsyncStorage from "@react-native-async-storage/async-storage";
import { ArticlesState } from "../store/articlesSlice";

const STORAGE_KEY = "ARTICLES_STATE_V1";

export async function saveArticlesState(state: ArticlesState) {
  try {
    const json = JSON.stringify(state);
    await AsyncStorage.setItem(STORAGE_KEY, json);
  } catch (e) {
    console.warn("Failed to save articles state", e);
  }
}

export async function loadArticlesState(): Promise<ArticlesState | null> {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    if (!json) return null;
    return JSON.parse(json) as ArticlesState;
  } catch (e) {
    console.warn("Failed to load articles state", e);
    return null;
  }
}
