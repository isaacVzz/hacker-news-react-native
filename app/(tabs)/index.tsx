import { router } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { fetchArticles } from "../../src/api/hackerNewsApi";
import ArticleRow from "../../src/components/ArticleRow";
import { RootState } from "../../src/store";
import {
  deleteArticle,
  fetchFailure,
  fetchStart,
  fetchSuccess,
  toggleFavorite,
} from "../../src/store/articlesSlice";

export default function HomeScreen() {
  const dispatch = useDispatch();
  const { allIds, byId, loading, favoriteIds } = useSelector(
    (state: RootState) => state.articles
  );

  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      dispatch(fetchStart());
      const articles = await fetchArticles();
      dispatch(fetchSuccess(articles));
    } catch (e: any) {
      dispatch(fetchFailure(e.message ?? "Error"));
    }
  }, [dispatch]);

  useEffect(() => {
    if (allIds.length === 0) {
      load();
    }
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  if (loading && allIds.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <FlatList
        data={allIds}
        keyExtractor={(id) => id}
        renderItem={({ item: id }) => {
          const article = byId[id];
          if (!article) return null;
          return (
            <ArticleRow
              title={article.title}
              author={article.author}
              createdAt={article.createdAt}
              isFavorite={favoriteIds.includes(article.id)}
              onToggleFavorite={() => dispatch(toggleFavorite(article.id))}
              onPress={() => {
                if (article.url) {
                  router.push(`/article/${encodeURIComponent(article.url)}`);
                }
              }}
              onDelete={() => dispatch(deleteArticle(id))}
            />
          );
        }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}
