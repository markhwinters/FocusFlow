import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect, useState } from "react";
import {
  Alert,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { clearAllData, getSettings, saveSettings } from "../../utils/storage";

export default function Settings() {
  const [defaultTimer, setDefaultTimer] = useState("25");
  const [sound, setSound] = useState(true);
  const [haptics, setHaptics] = useState(true);

  useEffect(() => {
    (async () => {
      const s = await getSettings();
      setDefaultTimer(String(s.defaultTimer || 25));
      setSound(s.sound ?? true);
      setHaptics(s.haptics ?? true);
    })();
  }, []);

  const handleSave = async () => {
    await saveSettings({
      defaultTimer: parseInt(defaultTimer),
      sound,
      haptics,
    });
    Alert.alert("Saved", "Your settings have been updated.");
  };

  const handleClear = async () => {
    await clearAllData(); // clears both sessions and reflections
    Alert.alert("Data Cleared", "All focus history and reflections removed.");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#121212] p-6">
      <View className="flex-row items-center mb-6">
        <Ionicons name="settings-outline" size={28} color="#00d4ff" />
        <Text className="text-white text-3xl ml-2">Settings</Text>
      </View>

      <Text className="text-white text-lg mb-2">
        Default Timer Length (minutes)
      </Text>
      <TextInput
        keyboardType="numeric"
        value={defaultTimer}
        onChangeText={setDefaultTimer}
        className="bg-[#1f1f1f] text-white rounded-xl px-4 py-2 mb-6"
      />

      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-white text-lg">Sound Cues</Text>
        <Switch value={sound} onValueChange={setSound} />
      </View>

      <View className="flex-row justify-between items-center mb-6">
        <Text className="text-white text-lg">Haptic Feedback</Text>
        <Switch value={haptics} onValueChange={setHaptics} />
      </View>

      <TouchableOpacity
        onPress={handleSave}
        className="bg-[#00d4ff] p-4 rounded-xl mb-4"
      >
        <Text className="text-center text-black text-lg font-semibold">
          Save Settings
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleClear}
        className="bg-red-500 p-4 rounded-xl"
      >
        <Text className="text-center text-white text-lg font-semibold">
          Clear All Data
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
