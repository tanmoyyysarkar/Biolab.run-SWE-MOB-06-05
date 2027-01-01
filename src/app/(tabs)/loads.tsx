import { mockLoads } from "@/data/loads";
import { router, useNavigation } from "expo-router";
import { useEffect } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function LoadsRoute() {
  const navigation = useNavigation();

  useEffect(() => {
    const parent = navigation.getParent();

    const showLightHeader = () => {
      parent?.setOptions({
        title: "Loads",
        headerStyle: { backgroundColor: "#DDE7EA" },
        headerTintColor: "#26383C",
      });
    };

    const showDarkHeader = () => {
      parent?.setOptions({
        title: "BioLab",
        headerStyle: { backgroundColor: "#0F1D1F" },
        headerTintColor: "#FFFFFF",
      });
    };

    showLightHeader();
    const unsubscribeFocus = navigation.addListener("focus", showLightHeader);
    const unsubscribeBlur = navigation.addListener("blur", showDarkHeader);

    return () => {
      unsubscribeFocus();
      unsubscribeBlur();
      showDarkHeader();
    };
  }, [navigation]);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Loads</Text>
        {Object.values(mockLoads).map((load) => (
          <Pressable
            key={load.id}
            accessibilityRole="button"
            onPress={() => router.push(`/loads/${load.id}`)}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
          >
            <View>
              <Text style={styles.loadName}>{load.id}</Text>
              <Text style={styles.loadDetail}>{load.instrument}</Text>
            </View>
            <Text style={styles.status}>{load.status}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#DDE7EA" },
  content: { padding: 16, paddingBottom: 30 },
  heading: {
    color: "#26383C",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
  },
  card: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#C9D4D6",
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    padding: 16,
  },
  pressed: { opacity: 0.75 },
  loadName: { color: "#26383C", fontSize: 16, fontWeight: "700" },
  loadDetail: { color: "#769096", fontSize: 13, marginTop: 4 },
  status: { color: "#4D6A72", fontSize: 13, fontWeight: "700" },
});
