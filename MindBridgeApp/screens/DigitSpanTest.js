import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function DigitSpanTest({ navigation }) {
  const [sequence, setSequence] = useState([]);
  const [userSequence, setUserSequence] = useState([]);
  const [level, setLevel] = useState(3); // start with 3 digits
  const [step, setStep] = useState("show"); // "show" or "recall"

  // Generate random sequence
  const generateSequence = (length) => {
    let seq = [];
    for (let i = 0; i < length; i++) {
      seq.push(Math.floor(Math.random() * 9) + 1); // digits 1-9
    }
    return seq;
  };

  const startTest = () => {
    const seq = generateSequence(level);
    setSequence(seq);
    setUserSequence([]);
    setStep("show");
    Alert.alert("Remember this sequence", seq.join(" - "), [
      { text: "OK", onPress: () => setStep("recall") },
    ]);
  };

  const handlePress = (num) => {
    if (step !== "recall") return;
    const newUserSeq = [...userSequence, num];
    setUserSequence(newUserSeq);

    if (newUserSeq.length === sequence.length) {
      if (JSON.stringify(newUserSeq) === JSON.stringify(sequence)) {
        Alert.alert("✅ Correct!", "Moving to next level");
        setLevel(level + 1);
      } else {
        Alert.alert("❌ Wrong!", "Test ended. Your score: " + (level - 2));
        setLevel(3); // reset
      }
      setStep("show");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Digit Span Test</Text>
      <Text style={styles.subtitle}>
        Memorize the numbers shown and repeat them in order.
      </Text>

      <TouchableOpacity style={styles.button} onPress={startTest}>
        <Text style={styles.buttonText}>Start Level {level}</Text>
      </TouchableOpacity>

      {step === "recall" && (
        <View style={styles.grid}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <TouchableOpacity
              key={num}
              style={styles.numButton}
              onPress={() => handlePress(num)}
            >
              <Text style={styles.numText}>{num}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#777" }]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 16, marginBottom: 20, textAlign: "center" },
  button: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 8,
    marginVertical: 10,
  },
  buttonText: { color: "#fff", fontSize: 18 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 20,
  },
  numButton: {
    width: 60,
    height: 60,
    margin: 5,
    backgroundColor: "#2196F3",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
  },
  numText: { fontSize: 20, color: "#fff", fontWeight: "bold" },
});
