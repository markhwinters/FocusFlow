import Ionicons from "@expo/vector-icons/Ionicons";
import { RouteProp } from "@react-navigation/native";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({
        route,
      }: {
        route: RouteProp<Record<string, object | undefined>, string>;
      }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#00d4ff",
        tabBarInactiveTintColor: "#666",
        tabBarStyle: {
          backgroundColor: "#0f0f0f",
          borderTopColor: "#1a1a1a",
          paddingBottom: 5,
          height: 60,
        },
        tabBarIcon: ({ color, size }) => {
          const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
            home: "home-outline",
            tasks: "stats-chart-outline",
            settings: "settings-outline",
            feedback: "chatbubble-ellipses-outline", // new feedback tab icon
          };
          return (
            <Ionicons name={icons[route.name]} size={size} color={color} />
          );
        },
      })}
    >
      <Tabs.Screen name="home" options={{ title: "Home" }} />
      <Tabs.Screen name="tasks" options={{ title: "History" }} />
      <Tabs.Screen name="settings" options={{ title: "Settings" }} />
      <Tabs.Screen name="feedback" options={{ title: "Feedback" }} />
    </Tabs>
  );
}
