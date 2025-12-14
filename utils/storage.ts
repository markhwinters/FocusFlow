import AsyncStorage from "@react-native-async-storage/async-storage";

const SESSION_KEY = "sessions";
const REFLECTION_KEY = "reflections";
const SETTINGS_KEY = "settings";

// --- Sessions ---
export const saveSession = async (duration: number) => {
  const existing = JSON.parse(
    (await AsyncStorage.getItem(SESSION_KEY)) || "[]"
  );
  const id = Date.now().toString();
  const newSession = {
    id,
    duration: String(duration),
    timestamp: new Date().toISOString(),
  };
  await AsyncStorage.setItem(
    SESSION_KEY,
    JSON.stringify([newSession, ...existing])
  );
  return id; // return sessionId for linking reflections
};

export const getSessions = async () => {
  return JSON.parse((await AsyncStorage.getItem(SESSION_KEY)) || "[]");
};

// --- Reflections ---
export const saveReflection = async (sessionId: string, text: string) => {
  const existing = JSON.parse(
    (await AsyncStorage.getItem(REFLECTION_KEY)) || "[]"
  );
  const newReflection = {
    id: Date.now().toString(),
    sessionId, // link to session
    text,
    timestamp: new Date().toISOString(),
  };
  await AsyncStorage.setItem(
    REFLECTION_KEY,
    JSON.stringify([newReflection, ...existing])
  );
};

export const getReflections = async () => {
  return JSON.parse((await AsyncStorage.getItem(REFLECTION_KEY)) || "[]");
};

// --- Clear all data ---
export const clearAllData = async () => {
  await AsyncStorage.removeItem(SESSION_KEY);
  await AsyncStorage.removeItem(REFLECTION_KEY);
};

// --- Settings ---
export const getSettings = async () => {
  const defaultSettings = { defaultTimer: 25, sound: true, haptics: true };
  const stored = await AsyncStorage.getItem(SETTINGS_KEY);
  return stored
    ? { ...defaultSettings, ...JSON.parse(stored) }
    : defaultSettings;
};

export const saveSettings = async (settings: any) => {
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};
