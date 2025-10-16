// screens/WordRecallTest.js
import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

const WORDS = ["Apple", "Table", "House", "River", "Book"];

export default function WordRecallTest({ navigation }) {
  const [showWords, setShowWords] = useState(true);
  const [userInput, setUserInput] = useState("");
  const [round, setRound] = useState("immediate"); // "immediate" or "delayed"
  const [score, setScore] = useState(null);

  const immediateTimer = useRef(null);
  const delayedTimer = useRef(null);

  // Show words for 5 seconds initially
  useEffect(() => {
    if (showWords) {
      immediateTimer.current = setTimeout(() => setShowWords(false), 5000);
    }
    return () => clearTimeout(immediateTimer.current);
  }, [showWords]);

  const checkRecall = () => {
    const recalled = userInput
      .split(/[ ,]+/)
      .map((w) => w.trim().toLowerCase())
      .filter((w) => w.length > 0);

    let correct = 0;
    WORDS.forEach((word) => {
      if (recalled.includes(word.toLowerCase())) correct++;
    });

    setScore(correct);

    if (round === "immediate") {
      Alert.alert(
        "Immediate Recall",
        `You recalled ${correct} out of ${WORDS.length} words.`,
        [
          {
            text: "Continue to Delayed Recall",
            onPress: () => {
              setRound("delayed");
              setUserInput("");
              setShowWords(false);

              // Delay 10 seconds before showing delayed recall prompt
              delayedTimer.current = setTimeout(() => {
                Alert.alert("⏰ Time for Delayed Recall", "Please recall again.");
              }, 10000);
            },
          },
        ]
      );
    } else {
      Alert.alert(
        "Delayed Recall",
        `You recalled ${correct} out of ${WORDS.length} words.`,
        [{ text: "Finish", onPress: () => navigation?.goBack() }]
      );
    }
  };

  // Clear delayed timer on unmount
  useEffect(() => {
    return () => clearTimeout(delayedTimer.current);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Word Recall Test ({round === "immediate" ? "Immediate" : "Delayed"})
      </Text>

      {showWords ? (
        <View>
          <Text style={styles.instruction}>Memorize these words:</Text>
          {WORDS.map((word, i) => (
            <Text key={i} style={styles.word}>
              {word}
            </Text>
          ))}
        </View>
      ) : (
        <View>
          <Text style={styles.instruction}>Type the words you remember:</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter words separated by spaces"
            value={userInput}
            onChangeText={setUserInput}
          />
          <TouchableOpacity style={styles.button} onPress={checkRecall}>
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  instruction: { fontSize: 16, textAlign: "center", marginBottom: 10 },
  word: { fontSize: 20, textAlign: "center", marginVertical: 5 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 15,
    borderRadius: 8,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "white", fontSize: 16 },
});
