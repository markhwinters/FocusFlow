import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "./global.css";

export default function Layout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right", // smooth slide transition
          gestureEnabled: true, // swipe back on iOS
          gestureDirection: "horizontal",
        }}
      />
      <StatusBar style="light" />
    </>
  );
}
