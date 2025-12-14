import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getSettings } from "../../utils/storage";

const PRESETS = [5, 10, 15, 20, 25, 30, 45];

export default function Home() {
  const router = useRouter();
  const [duration, setDuration] = useState<number>(25);
  const [custom, setCustom] = useState<string>("");
  const [defaultTimer, setDefaultTimer] = useState<number>(25);

  useEffect(() => {
    (async () => {
      const settings = await getSettings();
      setDefaultTimer(settings?.defaultTimer ?? 25);
    })();
  }, []);

  const handleStart = (time?: number) => {
    // Use the passed time, or custom input, or duration
    let minutes = time ?? duration;
    if (custom) {
      const parsed = parseInt(custom);
      if (!isNaN(parsed)) minutes = parsed;
    }
    router.push({ pathname: "/focus", params: { minutes } });
  };

  return (
    <SafeAreaView className="flex-1 bg-[#121212] p-6">
      <View className="flex-row items-center mb-6">
        <Ionicons name="home-outline" size={28} color="#00d4ff" />
        <Text className="text-white text-3xl font-semibold ml-2">
          Start Session
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => handleStart(defaultTimer)}
        className="flex-row items-center justify-center bg-[#00d4ff] py-4 rounded-xl mb-6"
      >
        <Ionicons name="flash-outline" size={22} color="black" />
        <Text className="text-black font-semibold ml-2">
          Quick Start ({defaultTimer} min)
        </Text>
      </TouchableOpacity>

      <View className="flex-row flex-wrap gap-3 mb-4">
        {PRESETS.map((m) => (
          <TouchableOpacity
            key={m}
            className={`rounded-2xl px-4 py-2 ${
              m === duration ? "bg-[#00d4ff]" : "bg-[#2a2a2a]"
            }`}
            onPress={() => setDuration(m)}
          >
            <Text
              className={`text-lg ${
                m === duration ? "text-black font-bold" : "text-white"
              }`}
            >
              {m} min
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        placeholder="Custom (min)"
        keyboardType="numeric"
        placeholderTextColor="#aaa"
        value={custom}
        onChangeText={setCustom}
        className="mt-4 border border-gray-600 rounded-xl px-4 py-2 text-white"
      />

      <TouchableOpacity
        onPress={() => handleStart()}
        className="bg-[#00d4ff] mt-8 py-4 rounded-xl"
      >
        <Text className="text-center text-lg text-black font-semibold">
          Start Focus Session
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
