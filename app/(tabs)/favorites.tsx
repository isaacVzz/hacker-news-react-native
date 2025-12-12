import { router } from "expo-router";
import React from "react";
import { FlatList, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import ArticleRow from "../../src/components/ArticleRow";
import { RootState } from "../../src/store";
import { deleteArticle, toggleFavorite } from "../../src/store/articlesSlice";

export default function FavoritesScreen() {
  const dispatch = useDispatch();
  const { favoriteIds, byId, deletedIds } = useSelector(
    (s: RootState) => s.articles
  );

  const items = favoriteIds
    .filter((id) => !deletedIds.includes(id))
    .map((id) => byId[id])
    .filter((a) => a !== undefined);

  return (
    <View style={{ flex: 1 }}>
      {items.length === 0 ? (
        <View style={{ padding: 16 }}>
          <Text style={{ color: "#666" }}>No favorites yet.</Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ArticleRow
              title={item.title}
              author={item.author}
              createdAt={item.createdAt}
              isFavorite={true}
              onToggleFavorite={() => dispatch(toggleFavorite(item.id))}
              onPress={() => {
                if (item.url) {
                  router.push(`/article/${encodeURIComponent(item.url)}`);
                }
              }}
              onDelete={() => dispatch(deleteArticle(item.id))}
            />
          )}
        />
      )}
    </View>
  );
}
