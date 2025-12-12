import { Ionicons } from "@expo/vector-icons";
import React, { useRef } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Swipeable from "react-native-gesture-handler/Swipeable";
import { formatRelativeTime } from "../services/time";

interface Props {
  title: string;
  author: string;
  createdAt: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onPress: () => void;
  onDelete: () => void;
}

const ArticleRow: React.FC<Props> = ({
  title,
  author,
  createdAt,
  isFavorite,
  onToggleFavorite,
  onPress,
  onDelete,
}) => {
  const swipeRef = useRef<Swipeable | null>(null);

  const renderRightActions = () => (
    <View style={styles.deleteContainer}>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => {
          swipeRef.current?.close();
          onDelete();
        }}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <Swipeable ref={swipeRef} renderRightActions={renderRightActions}>
      <TouchableOpacity style={styles.row} onPress={onPress}>
        <View style={{ width: "90%" }}>
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>
          <Text style={styles.meta}>
            {author} – {formatRelativeTime(createdAt)}
          </Text>
        </View>
        <TouchableOpacity onPress={onToggleFavorite} style={styles.starBtn}>
          <Ionicons
            name={isFavorite ? "star" : "star-outline"}
            size={20}
            color={isFavorite ? "#f1c40f" : "#777"}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    </Swipeable>
  );
};

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ddd",
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    fontWeight: "600",
    fontSize: 15,
  },
  meta: {
    marginTop: 4,
    fontSize: 12,
    color: "#666",
  },
  starBtn: { paddingLeft: 10 },
  deleteContainer: {
    justifyContent: "center",
    alignItems: "flex-end",
  },
  deleteButton: {
    backgroundColor: "red",
    justifyContent: "center",
    alignItems: "center",
    width: 80,
    height: "100%",
  },
  deleteText: {
    color: "white",
    fontWeight: "bold",
  },
});

export default ArticleRow;
