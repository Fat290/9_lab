import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const diceImages: { [key: number]: any } = {
    1: require("@/assets/images/Dice1.png"),
    2: require("@/assets/images/Dice2.png"),
    3: require("@/assets/images/Dice3.png"),
    4: require("@/assets/images/Dice4.png"),
    5: require("@/assets/images/Dice5.png"),
    6: require("@/assets/images/Dice6.png"),
  };

  const [dice1, setDice1] = React.useState(1);
  const [dice2, setDice2] = React.useState(1);

  const rollDice = () => {
    setDice1(Math.floor(Math.random() * 6) + 1);
    setDice2(Math.floor(Math.random() * 6) + 1);
  };

  const total = dice1 + dice2;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          Dice roller
        </Text>
      </View>

      <View
        style={styles.card}
        accessible
        accessibilityLabel={`Current roll. First die shows ${dice1}, second die shows ${dice2}. Total ${total}.`}
      >
        <View style={styles.diceRow}>
          <View style={styles.diceWrapper}>
            <Image
              source={diceImages[dice1]}
              style={styles.dice}
              accessibilityRole="image"
              accessibilityLabel={`First die showing ${dice1}`}
            />
            <Text style={styles.diceValue}>Die 1: {dice1}</Text>
          </View>

          <View style={styles.diceWrapper}>
            <Image
              source={diceImages[dice2]}
              style={styles.dice}
              accessibilityRole="image"
              accessibilityLabel={`Second die showing ${dice2}`}
            />
            <Text style={styles.diceValue}>Die 2: {dice2}</Text>
          </View>
        </View>

        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>{total}</Text>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={rollDice}
        accessibilityRole="button"
        accessibilityLabel="Roll both dice"
        accessibilityHint="Generates new random values for both dice and updates the total"
        hitSlop={12}
      >
        <Text style={styles.buttonText}>Roll dice</Text>
        <Text style={styles.buttonHelper}>Double tap or press Enter/Space</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f9ff",
    paddingHorizontal: 20,
    paddingVertical: 24,
    justifyContent: "center",
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0a1f44",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 15,
    color: "#3c4a68",
    lineHeight: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 4,
  },
  diceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  diceWrapper: {
    flex: 1,
    alignItems: "center",
  },
  dice: {
    width: 120,
    height: 120,
  },
  diceValue: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "600",
    color: "#0a1f44",
  },
  totalLabel: {
    marginTop: 18,
    fontSize: 14,
    color: "#42516a",
  },
  totalValue: {
    fontSize: 32,
    fontWeight: "700",
    color: "#0a7ea4",
  },
  button: {
    backgroundColor: "#0a7ea4",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPressed: {
    backgroundColor: "#09688a",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  buttonHelper: {
    marginTop: 4,
    color: "#d7e9f2",
    fontSize: 13,
  },
});
