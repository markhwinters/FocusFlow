import ReflectionModal from "@/Components/ReflectionModal";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Audio } from "expo-av";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import { SafeAreaView } from "react-native-safe-area-context";
import { getSettings, saveReflection, saveSession } from "../utils/storage";

export default function Focus() {
  const router = useRouter();
  const { minutes } = useLocalSearchParams();
  const totalSec = (parseInt(minutes as string) || 25) * 60;
  const [seconds, setSeconds] = useState(totalSec);
  const [settings, setSettings] = useState({ sound: true, haptics: true });
  const [showReflection, setShowReflection] = useState(false);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);

  // load settings
  useEffect(() => {
    (async () => setSettings(await getSettings()))();
  }, []);

  // Play the complete sound
  const playSound = async () => {
    if (!settings.sound) return;
    try {
      const { sound } = await Audio.Sound.createAsync(
        require("../assets/complete.mp3")
      );
      await sound.playAsync();
    } catch (e) {
      console.warn("Failed to play sound", e);
    }
  };

  const completeSession = async () => {
    // save session and get its ID
    const sessionId = await saveSession(parseInt(minutes as string));
    setCurrentSessionId(sessionId);

    // trigger haptics
    if (settings.haptics)
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // play sound
    await playSound();

    // show reflection modal
    setShowReflection(true);
  };

  useEffect(() => {
    if (seconds <= 0) {
      completeSession();
      return;
    }
    const timer = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [seconds]);

  const handleSaveReflection = async (text: string) => {
    if (currentSessionId) await saveReflection(currentSessionId, text);
    router.replace({ pathname: "/break", params: { lastSession: minutes } });
  };

  const progress = (seconds / totalSec) * 100;
  const format = (s: number) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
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
          <View style={{ alignItems: "center" }}>
            <Ionicons name="timer-outline" size={64} color="#00d4ff" />
            <Text
              style={{
                color: "#fff",
                fontSize: 48,
                fontWeight: "bold",
                marginTop: 12,
              }}
            >
              {format(seconds)}
            </Text>
            <Text style={{ color: "#aaa", marginTop: 4, fontSize: 14 }}>
              Stay focused...
            </Text>
          </View>
        )}
      </AnimatedCircularProgress>

      <ReflectionModal
        visible={showReflection}
        onClose={() => setShowReflection(false)}
        onSave={handleSaveReflection}
      />
    </SafeAreaView>
  );
}
