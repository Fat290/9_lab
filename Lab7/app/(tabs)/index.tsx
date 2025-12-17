import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import React, { useMemo, useState } from "react";
import {
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const storyData = {
  start: "t1",
  nodes: {
    t1: {
      id: "t1",
      text: "You wake up in a misty, dense forest; birds and insects echo everywhere. Two paths lie ahead: one leads deeper into the woods with faint light through the leaves, the other heads toward a hill with thin smoke rising in the distance.",
      choices: [
        { text: "Head into the deep forest", next: "t2" },
        { text: "Climb the smoky hill", next: "t3" },
      ],
    },
    t2: {
      id: "t2",
      text: "Entering the forest, you discover a colossal ancient tree. At its base is a small wooden door, as if it leads to another world. The air hums as though it’s alive.",
      choices: [
        { text: "Open the small door", next: "t4" },
        { text: "Pass the ancient tree and go deeper", next: "t5" },
      ],
    },
    t3: {
      id: "t3",
      text: "Atop the hill, the thin smoke reveals an old wooden house. Warm light spills from the window. You hear a whisper calling your name from inside, inviting you closer.",
      choices: [
        { text: "Knock on the wooden house", next: "t6" },
        { text: "Look around before approaching", next: "t7" },
      ],
    },
    t4: {
      id: "t4",
      text: "The door opens and leads you into a green-glowing cave. In the center, a crystal lake reflects shimmering light. A mysterious being appears, smiles, and hands you a brilliantly glowing gem. You realize it’s a gift from the forest—a symbol of wisdom and courage. You leave the cave with a light heart, feeling more mature and stronger than ever. 🌿✨ (LONG ENDING)",
      choices: [],
    },
    t5: {
      id: "t5",
      text: "You keep going deeper, through countless turns and dense trees. Eventually, you reach a wide river with no bridge. While you search for a way across, the sun begins to set and the forest grows dim. You find a large rock to rest on and realize this journey is a lesson in patience and observation. Though you haven’t found the exit, you feel you’ve learned much about yourself and the world. 🌌 (LONG ENDING)",
      choices: [],
    },
    t6: {
      id: "t6",
      text: "The door opens; a stranger in a silver cloak steps out and invites you in. Inside is a round table with maps, ancient books, and a magical lamp. The stranger speaks of a forgotten treasure in the forest and asks for your help. After a challenging journey, you and the stranger find the treasure, learn many ancient spells, and become guardians of the mystical forest. 🏡✨ (LONG ENDING)",
      choices: [],
    },
    t7: {
      id: "t7",
      text: "You look around and discover the wooden house is protected by many traps. Realizing the danger, you retreat into the forest and find a hidden path leading out. Though you don’t enter the house, you learn the value of caution and wisdom in every journey. Returning to the outside world, you carry precious experience and insight. 🌄 (LONG ENDING)",
      choices: [],
    },
  },
};

const ChoiceButton = ({
  label,
  onPress,
  hint,
  tone = "primary",
}: {
  label: string;
  onPress: () => void;
  hint?: string;
  tone?: "primary" | "secondary";
}) => {
  const gradient =
    tone === "primary" ? ["#22d3ee", "#0ea5e9"] : ["#475569", "#334155"];
  const textStyle =
    tone === "primary" ? styles.buttonText : styles.buttonTextSecondary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint}
      onPress={onPress}
      style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}
    >
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.buttonBackground}
      >
        <Text style={textStyle}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
};

export default function App() {
  const [currentId, setCurrentId] = useState(storyData.start);
  const [history, setHistory] = useState<string[]>([storyData.start]);

  const node = storyData.nodes[currentId];
  const isEnding = node.choices.length === 0;

  const statusLabel = useMemo(
    () => (isEnding ? "Journey complete" : "Exploring"),
    [isEnding]
  );

  const goTo = (nextId: string) => {
    setCurrentId(nextId);
    setHistory((prev) => [...prev, nextId]);
  };

  const restart = () => {
    setCurrentId(storyData.start);
    setHistory([storyData.start]);
  };

  return (
    <LinearGradient
      colors={["#0b1224", "#0f172a"]}
      style={styles.gradient}
      locations={[0, 1]}
    >
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.badgeRow}>
              <View style={styles.pill}>
                <Text style={styles.pillText}>Story</Text>
              </View>
              <View
                style={[
                  styles.pill,
                  { backgroundColor: "rgba(34,211,238,0.12)" },
                ]}
              >
                <Text style={[styles.pillText, styles.pillAccent]}>
                  {statusLabel}
                </Text>
              </View>
            </View>
            <Text style={styles.title}>Boss Level Challenge - Destiny</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionLabel}>
              {isEnding ? "Closing reflection" : "The story unfolds"}
            </Text>
            <ScrollView
              style={styles.storyScroll}
              contentContainerStyle={{ paddingBottom: 4 }}
              showsVerticalScrollIndicator={false}
            >
              <Text style={styles.storyText}>{node.text}</Text>
            </ScrollView>
            <Text style={styles.meta}>
              Step {history.length} • {statusLabel}
            </Text>
          </View>

          <View style={styles.choices}>
            {isEnding ? (
              <ChoiceButton
                label="Restart from the beginning"
                hint="Go back to the first choice"
                tone="secondary"
                onPress={restart}
              />
            ) : (
              node.choices.map((choice, index) => (
                <ChoiceButton
                  key={`${choice.next}-${index}`}
                  label={choice.text}
                  hint={`Choose to go to ${choice.text}`}
                  onPress={() => goTo(choice.next)}
                  tone="primary"
                />
              ))
            )}
          </View>
        </View>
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
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 16,
    maxWidth: 960,
    width: "100%",
    alignSelf: "center",
  },
  header: {
    alignItems: "center",
    gap: 10,
    paddingTop: Platform.select({ ios: 6, default: 2 }),
  },
  badgeRow: {
    flexDirection: "row",
    gap: 8,
  },
  pill: {
    backgroundColor: "rgba(255,255,255,0.06)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  pillText: {
    color: "#e2e8f0",
    fontSize: 12,
    letterSpacing: 0.6,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  pillAccent: {
    color: "#7dd3fc",
  },
  title: {
    color: "#e2e8f0",
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: 0.2,
    textAlign: "center",
  },
  subtitle: {
    color: "#cbd5e1",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
    gap: 8,
  },
  sectionLabel: {
    color: "#a5b4fc",
    fontSize: 13,
    letterSpacing: 0.4,
    fontWeight: "700",
  },
  storyScroll: {
    maxHeight: 320,
  },
  storyText: {
    color: "#e2e8f0",
    fontSize: 18,
    lineHeight: 28,
  },
  meta: {
    color: "#94a3b8",
    fontSize: 13,
    marginTop: 4,
  },
  choices: {
    gap: 12,
  },
  pressable: {
    borderRadius: 14,
    overflow: "hidden",
  },
  buttonBackground: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#0b1224",
    fontSize: 16,
    fontWeight: "800",
  },
  buttonTextSecondary: {
    color: "#e2e8f0",
    fontSize: 16,
    fontWeight: "800",
  },
  pressed: {
    opacity: 0.9,
    transform: [{ translateY: 1 }],
  },
});
