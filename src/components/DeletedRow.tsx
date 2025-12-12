import React, { useRef } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Swipeable from "react-native-gesture-handler/Swipeable";
import { Article } from "../types/Article";

type Props = {
  article: Article;
  onRestore: () => void;
  onPurge: () => void;
};

export default function DeletedRow({ article, onRestore, onPurge }: Props) {
  const swipeRef = useRef<Swipeable | null>(null);

  const renderRightActions = () => (
    <View style={styles.actions}>
      <TouchableOpacity
        style={[styles.btn, styles.restore]}
        onPress={() => {
          swipeRef.current?.close();
          onRestore();
        }}
      >
        <Text style={styles.btnText}>Restore</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, styles.purge]}
        onPress={() => {
          swipeRef.current?.close();
          onPurge();
        }}
      >
        <Text style={styles.btnText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <Swipeable ref={swipeRef} renderRightActions={renderRightActions}>
      <View style={styles.row}>
        <Text style={styles.title} numberOfLines={2}>
          {article.title}
        </Text>
        <Text style={styles.meta}>by {article.author}</Text>
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ddd",
    backgroundColor: "white",
  },
  title: { fontWeight: "600", fontSize: 15 },
  meta: { marginTop: 4, fontSize: 12, color: "#666" },
  actions: {
    flexDirection: "row",
    height: "100%",
    alignItems: "center",
  },
  btn: {
    width: 90,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  restore: { backgroundColor: "#2ecc71" },
  purge: { backgroundColor: "#e74c3c" },
  btnText: { color: "white", fontWeight: "bold" },
});
