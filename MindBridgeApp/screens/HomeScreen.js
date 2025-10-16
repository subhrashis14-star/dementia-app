import React from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  const tests = [
    { name: "Digit Span Test", screen: "DigitSpanTest", emoji: "🔢" },
    { name: "Clock Drawing Test", screen: "ClockDrawingTest", emoji: "⏰" },
    { name: "Trail Making Test", screen: "TrailMakingTest", emoji: "🛤️" },
    { name: "Word Recall Test", screen: "WordRecallTest", emoji: "📖" },
    { name: "Verbal Fluency Test", screen: "VerbalFluencyTest", emoji: "🗣️" },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🧠 Dementia Screening Tests</Text>
      <Text style={styles.subtitle}>Select a test to begin assessment</Text>

      <View style={styles.grid}>
        {tests.map((test, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => navigation.navigate(test.screen)}
          >
            <Text style={styles.cardEmoji}>{test.emoji}</Text>
            <Text style={styles.cardText}>{test.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#111827",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    marginBottom: 20,
    textAlign: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#4F46E5",
    paddingVertical: 20,
    borderRadius: 12,
    width: "48%",
    marginVertical: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  cardEmoji: {
    fontSize: 30,
    marginBottom: 8,
  },
  cardText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
