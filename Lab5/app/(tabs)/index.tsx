import { Audio } from "expo-av";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";

type NoteKey = {
  id: number;
  label: string;
  color: string;
};

const sounds: Record<number, number> = {
  1: require("../../assets/note1.wav"),
  2: require("../../assets/note2.wav"),
  3: require("../../assets/note3.wav"),
  4: require("../../assets/note4.wav"),
  5: require("../../assets/note5.wav"),
  6: require("../../assets/note6.wav"),
  7: require("../../assets/note7.wav"),
};

const keys: NoteKey[] = [
  { id: 1, label: "Do", color: "#F25F5C" },
  { id: 2, label: "Re", color: "#F7B267" },
  { id: 3, label: "Mi", color: "#F9C74F" },
  { id: 4, label: "Fa", color: "#90BE6D" },
  { id: 5, label: "Sol", color: "#45B7D1" },
  { id: 6, label: "La", color: "#4D96FF" },
  { id: 7, label: "Si", color: "#9B5DE5" },
];

export default function App() {
  const playSound = async (noteId: number) => {
    const soundAsset = sounds[noteId];
    if (!soundAsset) return;

    const { sound } = await Audio.Sound.createAsync(soundAsset);
    await sound.playAsync();

    // Auto-unload to keep memory usage low
    sound.setOnPlaybackStatusUpdate((status) => {
      if (status.didJustFinish) {
        sound.unloadAsync();
      }
    });
  };

  return (
    <LinearGradient
      colors={["#0f172a", "#0b1221", "#050910"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.background}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title}>Xylophone</Text>
          </View>

          <View
            style={styles.keysContainer}
            accessible
            accessibilityRole="adjustable"
            accessibilityLabel="Xylophone keys"
            accessibilityHint="Swipe up or down or tap to explore and play notes."
          >
            {keys.map((note) => (
              <Pressable
                key={note.id}
                style={({ pressed }) => [
                  styles.key,
                  { backgroundColor: note.color },
                  pressed && styles.keyPressed,
                ]}
                onPress={() => playSound(note.id)}
                accessibilityRole="button"
                accessibilityLabel={`Play note ${note.label}`}
                accessibilityHint={`Plays the ${note.label} note, number ${note.id}.`}
                android_ripple={{ color: "rgba(255,255,255,0.18)" }}
              >
                <View>
                  <Text style={styles.keyLabel}>{note.label}</Text>
                  <Text style={styles.keySubLabel}>Note {note.id}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    marginTop: 28,
  },
  card: {
    flex: 1,
    margin: 20,
    padding: 16,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  header: {
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#E2E8F0",
    letterSpacing: 1,
  },
  subtitle: {
    marginTop: 8,
    color: "#B4C0CF",
    fontSize: 14,
    lineHeight: 20,
  },
  keysContainer: {
    flex: 1,
    justifyContent: "space-between",
  },
  key: {
    flex: 1,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 14,
    justifyContent: "center",
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  keyPressed: {
    transform: [{ translateY: 2 }],
    opacity: 0.9,
  },
  keyLabel: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  keySubLabel: {
    marginTop: 4,
    color: "rgba(255,255,255,0.85)",
    fontSize: 14,
  },
});
