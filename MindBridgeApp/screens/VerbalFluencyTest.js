import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Alert } from "react-native";

export default function VerbalFluencyTest({ navigation }) {
  const [category, setCategory] = useState("Animals"); // you can randomize categories
  const [responses, setResponses] = useState([]);
  const [input, setInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(60); // 1 minute test

  useEffect(() => {
    let timer;
    if (timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else {
      endTest();
    }
    return () => clearTimeout(timer);
  }, [timeLeft]);

  const addResponse = () => {
    if (input.trim() !== "" && !responses.includes(input.trim().toLowerCase())) {
      setResponses([...responses, input.trim().toLowerCase()]);
      setInput("");
    } else {
      Alert.alert("⚠️ Invalid", "Word already used or empty.");
    }
  };

  const endTest = () => {
    Alert.alert(
      "⏳ Time’s up!",
      `You listed ${responses.length} words for ${category}.`,
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verbal Fluency Test</Text>
      <Text style={styles.subtitle}>
        Category: <Text style={styles.bold}>{category}</Text>
      </Text>
      <Text style={styles.timer}>⏰ Time Left: {timeLeft}s</Text>

      {timeLeft > 0 && (
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder={`Type a ${category.slice(0, -1)}...`}
            value={input}
            onChangeText={setInput}
          />
          <TouchableOpacity style={styles.addBtn} onPress={addResponse}>
            <Text style={styles.addText}>Add</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={responses}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <Text style={styles.word}>
            {index + 1}. {item}
          </Text>
        )}
        style={styles.list}
      />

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
  container: { flex: 1, padding: 20, alignItems: "center", backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 18, marginBottom: 5 },
  bold: { fontWeight: "bold", color: "#4CAF50" },
  timer: { fontSize: 18, color: "red", marginBottom: 15 },
  inputRow: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    padding: 10,
    flex: 1,
    fontSize: 16,
  },
  addBtn: {
    marginLeft: 10,
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 8,
  },
  addText: { color: "#fff", fontWeight: "bold" },
  list: { width: "100%", marginTop: 10 },
  word: { fontSize: 16, paddingVertical: 4 },
  button: {
    marginTop: 20,
    padding: 12,
    backgroundColor: "#4CAF50",
    borderRadius: 8,
    width: "50%",
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 18 },
});
