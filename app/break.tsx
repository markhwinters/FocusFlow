import Ionicons from "@expo/vector-icons/Ionicons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Break() {
  const router = useRouter();
  const { lastSession } = useLocalSearchParams();
  const [seconds, setSeconds] = useState<number>(5 * 60); // 5-minute default break

  useEffect(() => {
    if (seconds <= 0) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace("/(tabs)/home");
      return;
    }
    const timer = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [seconds]);

  // Fix: explicitly type s as number
  const format = (s: number): string =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  const progress = (seconds / 300) * 100; // assuming 5-minute break = 300s

  return (
    <SafeAreaView className="flex-1 bg-[#101010] justify-center items-center p-6">
      <AnimatedCircularProgress
        size={240}
        width={10}
        fill={progress}
        tintColor="#00d4ff"
        backgroundColor="#222"
        rotation={0}
        lineCap="round"
      >
        {() => (
          <View className="items-center">
            <Ionicons name="timer-outline" size={64} color="#00d4ff" />
            <Text className="text-white text-5xl font-bold mt-3">
              {format(seconds)}
            </Text>
            <Text className="text-gray-400 mt-1">Break time...</Text>
          </View>
        )}
      </AnimatedCircularProgress>

      <TouchableOpacity
        onPress={() => router.replace("/(tabs)/home")}
        className="bg-[#00d4ff] mt-8 py-3 px-8 rounded-xl"
      >
        <Text className="text-black text-lg font-semibold">Skip Break</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          router.push({ pathname: "/focus", params: { minutes: lastSession } })
        }
        className="mt-4"
      >
        <Text className="text-gray-400 underline">Start Next Focus</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
