import { Dimensions } from "react-native";
import { StatusBar } from "expo-status-bar";
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from "react-native-safe-area-context";
import AppRoutes from "./src/navigators/AppRoutes";

const fallbackMetrics = initialWindowMetrics ?? {
  frame: {
    x: 0,
    y: 0,
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height,
  },
  insets: { top: 0, right: 0, bottom: 0, left: 0 },
};

export default function App() {
  return (
    <SafeAreaProvider initialMetrics={fallbackMetrics}>
      <StatusBar style="dark" />
      <AppRoutes />
    </SafeAreaProvider>
  );
}
