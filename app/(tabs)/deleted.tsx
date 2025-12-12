import React from "react";
import { FlatList, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import DeletedRow from "../../src/components/DeletedRow";
import { RootState } from "../../src/store";
import { purgeDeleted, restoreArticle } from "../../src/store/articlesSlice";

export default function DeletedScreen() {
  const dispatch = useDispatch();
  const { deletedIds, byId } = useSelector((s: RootState) => s.articles);

  const items = deletedIds.map((id) => byId[id]).filter((a) => a !== undefined);

  return (
    <View style={{ flex: 1 }}>
      {items.length === 0 ? (
        <View style={{ padding: 16 }}>
          <Text style={{ color: "#666" }}>No deleted articles.</Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <DeletedRow
              article={item}
              onRestore={() => dispatch(restoreArticle(item.id))}
              onPurge={() => dispatch(purgeDeleted(item.id))}
            />
          )}
        />
      )}
    </View>
  );
}
