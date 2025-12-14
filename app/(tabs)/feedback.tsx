// app/(tabs)/feedback.tsx
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import {
  Alert,
  Linking,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FeedbackPage() {
  const [text, setText] = useState("");

  const handleSendEmail = async () => {
    if (!text.trim())
      return Alert.alert("Error", "Please enter feedback before sending.");

    const subject = encodeURIComponent("FocusFlow App Feedback");
    const body = encodeURIComponent(
      `${text.trim()}\n\nApp Version: 1.0.0\nOS: ${Platform.OS}`
    );
    const mailtoUrl = `mailto:nulimitz3602gmail.com?subject=${subject}&body=${body}`;

    try {
      const supported = await Linking.canOpenURL(mailtoUrl);
      if (supported) {
        await Linking.openURL(mailtoUrl);
        setText("");
      } else {
        Alert.alert("Error", "Email client is not available on this device.");
      }
    } catch {
      Alert.alert("Error", "Could not open email client.");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#121212] p-6">
      {/* Header */}
      <View className="flex-row items-center mb-6">
        <Ionicons
          name="chatbubble-ellipses-outline"
          size={28}
          color="#00d4ff"
        />
        <Text className="text-white text-3xl font-semibold ml-2">Feedback</Text>
      </View>

      {/* Feedback Input */}
      <TextInput
        placeholder="Type your feedback..."
        placeholderTextColor="#aaa"
        value={text}
        onChangeText={setText}
        multiline
        className="bg-[#1f1f1f] text-white rounded-xl px-4 py-3 mb-4 min-h-[100px] text-base"
      />

      {/* Send Button */}
      <TouchableOpacity
        onPress={handleSendEmail}
        className="bg-[#00d4ff] py-4 rounded-xl mb-4"
      >
        <Text className="text-black font-semibold text-center text-lg">
          Send Feedback
        </Text>
      </TouchableOpacity>

      {/* Optional Info */}
      <Text className="text-gray-400 text-sm text-center">
        Your feedback will open your email client for submission.
      </Text>
    </SafeAreaView>
  );
}
