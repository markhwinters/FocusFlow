import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { Animated, Text } from "react-native";

export default function Index() {
  const router = useRouter();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.3,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    const timer = setTimeout(() => router.replace("/auth"), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={["#0f2027", "#203a43", "#2c5364"]}
      className="flex-1 justify-center items-center"
    >
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <Ionicons name="timer-outline" size={96} color="#00d4ff" />
      </Animated.View>
      <Text className="text-white text-3xl font-semibold mt-4">FocusFlow</Text>
      <Text className="text-gray-300 mt-2 text-sm">Breathe. Focus. Flow.</Text>
    </LinearGradient>
  );
}
