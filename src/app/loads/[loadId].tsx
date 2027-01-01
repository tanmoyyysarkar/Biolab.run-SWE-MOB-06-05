import { LoadDetailScreen } from "@/components/load/LoadDetailScreen";
import { fetchLoadById } from "@/data/fetch";
import type { LoadDetail } from "@/data/types";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function LoadRoute() {
  const { loadId } = useLocalSearchParams<{ loadId: string }>();
  const [load, setLoad] = useState<LoadDetail | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    setLoaded(false);
    setLoad(null);

    void fetchLoadById(loadId).then((result) => {
      if (!active) return;
      setLoad(result);
      setLoaded(true);
    });

    return () => {
      active = false;
    };
  }, [loadId]);

  if (load) return <LoadDetailScreen load={load} />;

  return (
    <View style={styles.message}>
      <Text style={styles.messageText}>
        {loaded ? "This load isn't available." : "Loading load…"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  message: {
    alignItems: "center",
    backgroundColor: "#EEF4F6",
    flex: 1,
    justifyContent: "center",
  },
  messageText: { color: "#1B2E33", fontSize: 15, fontWeight: "500" },
});
