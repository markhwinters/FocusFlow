import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Modal, Text, TextInput, TouchableOpacity, View } from "react-native";

interface ReflectionModalProps {
  visible: boolean;
  onClose?: () => void;
  onSave: (text: string) => void;
}

export default function ReflectionModal({
  visible,
  onClose,
  onSave,
}: ReflectionModalProps) {
  const router = useRouter();
  const [text, setText] = useState("");

  const handleCancel = () => {
    setText("");
    router.replace("/tasks"); // navigate to Tasks page
  };

  const handleSave = () => {
    if (!text.trim()) return;
    onSave(text.trim());
    setText("");
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View className="flex-1 bg-[#121212] p-6">
        {/* Header */}
        <View className="flex-row items-center mb-6">
          <Ionicons name="create-outline" size={28} color="#00d4ff" />
          <Text className="text-white text-3xl font-semibold ml-2">
            Reflection
          </Text>
        </View>

        {/* Text Input */}
        <TextInput
          placeholder="Write your reflection..."
          placeholderTextColor="#aaa"
          value={text}
          onChangeText={setText}
          multiline
          className="bg-[#1f1f1f] text-white rounded-xl p-4 min-h-[100px] mb-6"
        />

        {/* Buttons */}
        <View className="flex-row justify-between">
          <TouchableOpacity
            onPress={handleCancel}
            className="bg-gray-600 p-4 rounded-xl flex-1 mr-2"
          >
            <Text className="text-white text-center font-semibold">Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleSave}
            className="bg-[#00d4ff] p-4 rounded-xl flex-1"
          >
            <Text className="text-black text-center font-semibold">Save</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
