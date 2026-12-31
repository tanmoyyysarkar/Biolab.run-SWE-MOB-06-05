import { DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";

const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#0F1D1F",
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={AppTheme}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerBackTitle: "Back",
          headerTitleAlign: "center",
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: AppTheme.colors.background,
          },
          headerTintColor: "white",
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "Alerts",
          }}
        />
        <Stack.Screen
          name="runs/[runId]"
          options={{
            title: "Run",
          }}
        />
        <Stack.Screen
          name="loads/[loadId]"
          options={{
            title: "Load",
            headerStyle: { backgroundColor: "#DDE7EA" },
            headerTintColor: "#26383C",
          }}
        />
        <Stack.Screen
          name="samples/[sampleId]"
          options={{
            title: "Sample",
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}
