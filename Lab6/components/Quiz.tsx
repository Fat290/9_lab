import { MaterialIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useMemo, useState } from "react";
import { Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";

interface Question {
  question: string;
  answer: boolean;
}

const questions: Question[] = [
  { question: "Dolphins are mammals.", answer: true },
  { question: "Penguins can fly.", answer: false },
  { question: "Elephants live the longest of all animals.", answer: false },
  { question: "Sea turtles can live over 100 years.", answer: true },
  { question: "An octopus eye is shaped like a W.", answer: false },
  { question: "Lions live in prides.", answer: true },
  { question: "Giraffes can swim.", answer: false },
  { question: "Sharks must swim constantly to breathe.", answer: true },
  { question: "Frogs can absorb water through their skin.", answer: true },
  { question: "Pandas only eat bamboo.", answer: false },
];

const Quiz: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [showIcon, setShowIcon] = useState<null | boolean>(null);

  const currentStep = showResult ? questions.length : current + 1;

  const handleAnswer = (userAnswer: boolean) => {
    const correct = questions[current].answer === userAnswer;
    setShowIcon(correct);
    if (correct) {
      setScore(score + 1);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }

    setTimeout(() => {
      setShowIcon(null);
      if (current + 1 < questions.length) {
        setCurrent(current + 1);
      } else {
        setShowResult(true);
      }
    }, 950);
  };

  const progress = useMemo(() => {
    const answered = showResult ? questions.length : current;
    return (answered / questions.length) * 100;
  }, [current, showResult]);

  const AnswerButton = ({
    label,
    value,
    color,
  }: {
    label: string;
    value: boolean;
    color: string;
  }) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Chọn ${label}`}
      accessibilityHint="Trả lời câu hỏi đúng hoặc sai"
      accessibilityState={{ disabled: showIcon !== null }}
      onPress={() => handleAnswer(value)}
      disabled={showIcon !== null}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: color,
          opacity: showIcon !== null ? 0.55 : pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={styles.buttonContent}>
        <MaterialIcons
          name={value ? "check" : "close"}
          size={22}
          color="#fff"
        />
        <Text style={styles.buttonText}>{label}</Text>
      </View>
    </Pressable>
  );

  return (
    <LinearGradient
      colors={["#1e0935", "#3b1f5f", "#6d28d9"]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.wrapper}>
          <View style={styles.topRow}>
            <View style={styles.tag}>
              <MaterialIcons name="pets" size={18} color="#e0f2fe" />
              <Text style={styles.tagText}>Animal Facts</Text>
            </View>
            <View style={[styles.tag, styles.scoreTag]}>
              <MaterialIcons name="stars" size={18} color="#0b3b60" />
              <Text style={styles.scoreText}>
                {score} / {questions.length}
              </Text>
            </View>
          </View>

          <View
            style={styles.progressTrack}
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel="Quiz progress"
            accessibilityValue={{
              min: 0,
              max: questions.length,
              now: currentStep,
            }}
          >
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
            <Text style={styles.progressLabel}>
              Question {currentStep} / {questions.length}
            </Text>
          </View>

          <View style={styles.quizBox}>
            {!showResult ? (
              <>
                <Text style={styles.helper}>
                  True or false? Trust your instinct.
                </Text>
                <Text
                  style={styles.question}
                  accessibilityRole="header"
                  accessibilityLabel={`Question ${currentStep}: ${questions[current].question}`}
                >
                  {questions[current].question}
                </Text>

                <View style={styles.buttonRow}>
                  <AnswerButton label="True" value={true} color="#22c55e" />
                  <AnswerButton label="False" value={false} color="#0284c7" />
                </View>

                {showIcon !== null && (
                  <View style={styles.iconBox} accessibilityLiveRegion="polite">
                    {showIcon ? (
                      <MaterialIcons
                        name="check-circle"
                        size={64}
                        color="#22c55e"
                      />
                    ) : (
                      <MaterialIcons name="cancel" size={64} color="#f87171" />
                    )}
                    <Text style={styles.feedbackText}>
                      {showIcon ? "Correct!" : "Not quite yet."}
                    </Text>
                  </View>
                )}
              </>
            ) : (
              <View style={styles.resultBox} accessibilityLiveRegion="polite">
                <MaterialIcons name="emoji-events" size={56} color="#fbbf24" />
                <Text style={styles.resultTitle}>You finished!</Text>
                <Text style={styles.resultSubtitle}>
                  Correct answers: {score} / {questions.length}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Restart the quiz"
                  style={({ pressed }) => [
                    styles.restartBtn,
                    { opacity: pressed ? 0.9 : 1 },
                  ]}
                  onPress={() => {
                    setCurrent(0);
                    setScore(0);
                    setShowResult(false);
                  }}
                >
                  <MaterialIcons name="refresh" size={20} color="#0b3b60" />
                  <Text style={styles.restartText}>Try again</Text>
                </Pressable>
              </View>
            )}
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  wrapper: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 14,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: "rgba(168,85,247,0.18)",
    borderRadius: 999,
  },
  tagText: {
    color: "#f5f3ff",
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  scoreTag: {
    backgroundColor: "#f3e8ff",
  },
  scoreText: {
    color: "#4c1d95",
    fontWeight: "700",
  },
  progressTrack: {
    height: 20,
    backgroundColor: "rgba(255,255,255,0.16)",
    borderRadius: 999,
    overflow: "hidden",
    position: "relative",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#c084fc",
  },
  progressLabel: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 12,
    color: "#f3e8ff",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  quizBox: {
    backgroundColor: "rgba(255,255,255,0.97)",
    borderRadius: 24,
    padding: 24,
    flex: 1,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
    gap: 18,
  },
  helper: {
    color: "#0b3b60",
    opacity: 0.8,
    fontWeight: "500",
    letterSpacing: 0.2,
    textAlign: "center",
  },
  question: {
    fontSize: 24,
    color: "#0b3b60",
    fontWeight: "800",
    textAlign: "center",
    lineHeight: 32,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "500",
    letterSpacing: 1,
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  iconBox: {
    alignItems: "center",
    gap: 8,
  },
  feedbackText: {
    color: "#0b3b60",
    fontWeight: "700",
  },
  resultBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  resultTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0b3b60",
  },
  resultSubtitle: {
    fontSize: 18,
    color: "#155e75",
    fontWeight: "600",
  },
  restartBtn: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#e0f2fe",
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 14,
  },
  restartText: {
    color: "#0b3b60",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  caption: {
    color: "#cbd5e1",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
  },
});

export default Quiz;
