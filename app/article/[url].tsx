import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { WebView } from "react-native-webview";

export default function ArticleWebView() {
  const { url } = useLocalSearchParams();

  if (!url) return null;

  return (
    <View style={{ flex: 1 }}>
      <WebView
        source={{ uri: url as string }}
        startInLoadingState
        renderLoading={() => <ActivityIndicator style={{ marginTop: 20 }} />}
      />
    </View>
  );
}
