import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  Polygon,
  RadialGradient,
  Stop,
  Text as SvgText,
} from "react-native-svg";

const ANSWERS = [
  "Absolutely yes",
  "You can count on it",
  "Yes",
  "Very likely",
  "Ask again later",
  "Cannot predict right now",
  "Don't count on it",
  "My answer is no",
];

export default function Magic8Ball() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [showError, setShowError] = useState(false);

  const askBall = () => {
    const trimmed = question.trim();
    if (trimmed === "") {
      setAnswer("");
      setShowError(true);
      return;
    }
    setShowError(false);
    const idx = Math.floor(Math.random() * ANSWERS.length);
    setAnswer(ANSWERS[idx]);
    Haptics.selectionAsync();
  };

  const isQuestionEmpty = question.trim().length === 0;

  return (
    <LinearGradient
      colors={["#e0f2fe", "#dbeafe", "#e0f7fa"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Magic 8 Ball 🎱</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Yes/No question</Text>
            <TextInput
              style={styles.input}
              placeholder="Type your yes/no question..."
              placeholderTextColor="#6b7280"
              value={question}
              onChangeText={setQuestion}
              returnKeyType="done"
              accessibilityLabel="Enter a yes or no question"
              accessibilityHint="Example: Will it rain today?"
            />
            <Pressable
              onPress={askBall}
              disabled={isQuestionEmpty}
              accessibilityRole="button"
              accessibilityState={{ disabled: isQuestionEmpty }}
              accessibilityLabel="Ask the magic ball"
              accessibilityHint="Press to get an answer"
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
                isQuestionEmpty && styles.buttonDisabled,
              ]}
            >
              <Text style={styles.buttonText}>
                {isQuestionEmpty ? "Enter a question first" : "Ask the Ball"}
              </Text>
            </Pressable>
            {showError && (
              <Text style={styles.helperText}>
                Please enter a question before asking.
              </Text>
            )}
          </View>

          <View style={styles.ballSection}>
            <View style={styles.ballContainer}>
              <Svg width={280} height={280} viewBox="0 0 260 260">
                <Defs>
                  <RadialGradient id="grad" cx="50%" cy="50%" r="50%">
                    <Stop offset="0%" stopColor="#4b5563" stopOpacity="1" />
                    <Stop offset="100%" stopColor="#0b1224" stopOpacity="1" />
                  </RadialGradient>
                </Defs>
                <Circle cx="130" cy="130" r="120" fill="url(#grad)" />
                <Ellipse
                  cx="130"
                  cy="230"
                  rx="80"
                  ry="18"
                  fill="#0f172a"
                  opacity="0.25"
                />
                <G>
                  <Polygon
                    points="130,78 88,170 172,170"
                    fill="#2563eb"
                    stroke="#1d4ed8"
                    strokeWidth="3"
                    opacity="0.95"
                  />
                  {answer !== "" && (
                    <SvgText
                      x="130"
                      y="145"
                      fontSize="18"
                      fill="#e2e8f0"
                      fontWeight="bold"
                      textAnchor="middle"
                      alignmentBaseline="middle"
                      fontFamily="Arial"
                    >
                      {answer.length > 18
                        ? answer.slice(0, 18) + "..."
                        : answer}
                    </SvgText>
                  )}
                </G>
              </Svg>
            </View>
            {answer !== "" && (
              <View style={styles.answerBox}>
                <Text style={styles.answerLabel}>Answer</Text>
                <Text style={styles.answerText}>{answer}</Text>
              </View>
            )}
          </View>

          <View style={styles.tips}>
            <Text style={styles.tipsTitle}>Tips</Text>
            <Text style={styles.tip}>
              • Use clear yes/no phrasing for best results.
            </Text>
            <Text style={styles.tip}>
              • Press “Ask the Ball” or Enter after typing.
            </Text>
            <Text style={styles.tip}>
              • Colors and sizing are tuned for readability.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    padding: 24,
    gap: 12,
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#0b1120",
    textAlign: "center",
  },
  subtitle: {
    marginTop: 6,
    color: "#0b1120",
    fontSize: 16,
    opacity: 0.85,
    textAlign: "center",
  },
  header: {
    width: "100%",
    alignItems: "center",
    marginBottom: 12,
    marginTop: 16,
  },
  card: {
    width: "100%",
    maxWidth: 520,
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(14,165,233,0.18)",
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0f172a",
    marginBottom: 8,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 14,
    padding: 14,
    fontSize: 18,
    backgroundColor: "#f8fafc",
    color: "#0f172a",
  },
  button: {
    backgroundColor: "#0ea5e9",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 18,
    marginTop: 12,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 4,
  },
  buttonPressed: {
    backgroundColor: "#0284c7",
  },
  buttonDisabled: {
    backgroundColor: "#bae6fd",
  },
  buttonText: {
    color: "#0b1120",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  helperText: {
    color: "#b91c1c",
    marginTop: 8,
    fontSize: 14,
  },
  ballSection: {
    alignItems: "center",
    width: "100%",
    maxWidth: 520,
    backgroundColor: "rgba(15,23,42,0.18)",
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(15,23,42,0.2)",
  },
  ballContainer: {
    marginTop: 12,
    marginBottom: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  answerBox: {
    backgroundColor: "#e0f2fe",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#bae6fd",
    minWidth: 200,
    alignItems: "center",
  },
  answerLabel: {
    fontSize: 14,
    color: "#0f172a",
    opacity: 0.65,
    marginBottom: 4,
  },
  answerText: {
    fontSize: 24,
    color: "#0f172a",
    textAlign: "center",
    fontWeight: "600",
  },
  tips: {
    width: "100%",
    maxWidth: 520,
    backgroundColor: "rgba(255,255,255,0.85)",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(14,165,233,0.15)",
    gap: 6,
  },
  tipsTitle: {
    fontWeight: "700",
    color: "#0f172a",
    fontSize: 15,
  },
  tip: {
    color: "#0f172a",
    opacity: 0.9,
    fontSize: 14,
    lineHeight: 20,
  },
});
