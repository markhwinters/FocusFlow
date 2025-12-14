import { useEffect } from 'react';
import * as LocalAuthentication from 'expo-local-authentication';
import { useRouter } from 'expo-router';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function Auth() {
  const router = useRouter();

  const authenticate = async () => {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Unlock FocusFlow',
      });
      if (result.success) router.replace('/(tabs)/home');
    } catch (e) {
      router.replace('/(tabs)/home');
    }
  };

  useEffect(() => {
    authenticate();
  }, []);

  return (
    <View className="flex-1 bg-[#111] justify-center items-center">
      <Ionicons name="finger-print-outline" size={90} color="#00d4ff" />
      <TouchableOpacity onPress={authenticate} className="mt-6">
        <Text className="text-white text-lg">Tap to authenticate</Text>
      </TouchableOpacity>
    </View>
  );
}
