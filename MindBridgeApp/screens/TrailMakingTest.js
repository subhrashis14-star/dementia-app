import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";

const LETTERS = ["A", "B", "C"];
const NUMBERS = ["1", "2", "3"];

export default function TrailMakingTest({ navigation }) {
  const [stage, setStage] = useState("letters"); // "letters" → "numbers" → "done"
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePress = (value) => {
    let currentSet = stage === "letters" ? LETTERS : NUMBERS;

    if (value === currentSet[currentIndex]) {
      if (currentIndex === currentSet.length - 1) {
        // Completed this stage
        if (stage === "letters") {
          Alert.alert("✅ Letters Done!", "Now do numbers.", [
            { text: "OK", onPress: () => {
                setStage("numbers");
                setCurrentIndex(0);
              }
            }
          ]);
        } else if (stage === "numbers") {
          Alert.alert("🎉 Test Completed", "You successfully finished!", [
            { text: "Finish", onPress: () => navigation.goBack() }
          ]);
          setStage("done");
        }
      } else {
        setCurrentIndex(currentIndex + 1);
      }
    } else {
      Alert.alert("❌ Wrong", "Tap the correct next item.");
    }
  };

  const renderButtons = () => {
    let items = stage === "letters" ? LETTERS : NUMBERS;
    return (
      <View style={styles.grid}>
        {items.map((val) => (
          <TouchableOpacity
            key={val}
            style={[
              styles.circle,
              val === (stage === "letters" ? LETTERS[currentIndex] : NUMBERS[currentIndex]) && styles.highlight,
            ]}
            onPress={() => handlePress(val)}
          >
            <Text style={styles.num}>{val}</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trail Making Test</Text>
      <Text style={styles.subtitle}>
        {stage === "letters" && "Tap letters in order: A → B → C"}
        {stage === "numbers" && "Now tap numbers in order: 1 → 2 → 3"}
        {stage === "done" && "Test finished!"}
      </Text>
      {stage !== "done" && renderButtons()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 16, marginBottom: 20, textAlign: "center" },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center" },
  circle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
  },
  highlight: { backgroundColor: "#4CAF50" },
  num: { fontSize: 22, fontWeight: "bold" },
});
