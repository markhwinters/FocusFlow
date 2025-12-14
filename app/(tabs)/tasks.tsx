import Ionicons from "@expo/vector-icons/Ionicons";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Dimensions, FlatList, Text, View } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { SafeAreaView } from "react-native-safe-area-context";
import { getReflections, getSessions } from "../../utils/storage";

interface Session {
  id: string;
  duration: number | string;
  timestamp: string;
}

interface Reflection {
  id: string;
  sessionId: string;
  text: string;
  timestamp: string;
}

export default function Tasks() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [reflections, setReflections] = useState<Reflection[]>([]);

  const loadData = async () => {
    const sess = await getSessions();
    const refl = await getReflections();
    setSessions(sess || []);
    setReflections(refl || []);
  };

  // Reload sessions and reflections whenever screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const dailyTotals = sessions.reduce<Record<string, number>>((acc, s) => {
    const day = s.timestamp.split("T")[0];
    acc[day] = (acc[day] || 0) + Number(s.duration);
    return acc;
  }, {});

  const labels = Object.keys(dailyTotals).slice(-7);
  const data = Object.values(dailyTotals).slice(-7);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#121212", padding: 16 }}>
      <View
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 24 }}
      >
        <Ionicons name="stats-chart-outline" size={28} color="#00d4ff" />
        <Text
          style={{
            color: "#fff",
            fontSize: 28,
            marginLeft: 8,
            fontWeight: "600",
          }}
        >
          Focus History
        </Text>
      </View>

      {labels.length > 0 && (
        <View style={{ width: "100%", alignItems: "center" }}>
          <LineChart
            data={{ labels, datasets: [{ data }] }}
            width={Dimensions.get("window").width} // full width
            height={220}
            chartConfig={{
              color: () => "#00d4ff",
              backgroundGradientFrom: "#1a1a1a",
              backgroundGradientTo: "#1a1a1a",
              labelColor: () => "#fff",
              propsForLabels: { fontSize: 12 },
            }}
            style={{ borderRadius: 16 }}
            withInnerLines={false}
            withOuterLines={false}
            fromZero
            segments={4}
          />
        </View>
      )}

      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const sessionReflections = reflections.filter(
            (r) => r.sessionId === item.id
          );
          return (
            <View
              style={{
                backgroundColor: "#1f1f1f",
                padding: 12,
                borderRadius: 12,
                marginTop: 12,
              }}
            >
              <Text style={{ color: "#fff" }}>{item.duration} min</Text>
              <Text style={{ color: "#aaa", fontSize: 12 }}>
                {new Date(item.timestamp).toLocaleString()}
              </Text>
              {sessionReflections.map((r) => (
                <Text key={r.id} style={{ color: "#00d4ff", marginTop: 6 }}>
                  💬 {r.text}
                </Text>
              ))}
            </View>
          );
        }}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </SafeAreaView>
  );
}
