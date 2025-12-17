import RNSlider from "@react-native-community/slider";
import React, { useState } from "react";
import {
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const GENDERS = [
  { key: "male", label: "Male", icon: "♂" },
  { key: "female", label: "Female", icon: "♀" },
];

const getBMICategory = (bmi: number) => {
  if (bmi < 18.5) return { label: "Underweight", color: "#FFD600" };
  if (bmi < 25) return { label: "Normal", color: "#64FFDA" };
  if (bmi < 30) return { label: "Overweight", color: "#FFA726" };
  return { label: "Obese", color: "#FF1744" };
};

const Slider =
  Platform.OS === "web"
    ? (props: any) => (
        <input
          type="range"
          min={props.minimumValue}
          max={props.maximumValue}
          value={props.value}
          onChange={(e) => props.onValueChange(Number(e.target.value))}
          style={{
            width: "100%",
            accentColor: "#64FFDA",
            marginTop: 12,
            marginBottom: 4,
          }}
        />
      )
    : (props: any) => (
        <RNSlider
          minimumValue={props.minimumValue}
          maximumValue={props.maximumValue}
          value={props.value}
          step={props.step}
          onValueChange={props.onValueChange}
          minimumTrackTintColor="#64FFDA"
          maximumTrackTintColor="#233554"
          thumbTintColor="#64FFDA"
          style={{ width: "100%", marginTop: 12, marginBottom: 4 }}
        />
      );

export default function BMICalculator() {
  const [gender, setGender] = useState<"male" | "female" | null>(null);
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(60);
  const [age, setAge] = useState(20);
  const [showResult, setShowResult] = useState(false);
  const [bmi, setBmi] = useState(0);
  const [category, setCategory] = useState<{
    label: string;
    color: string;
  } | null>(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    setError("");
    if (!gender) {
      setError("Please select gender!");
      return;
    }
    if (
      height < 100 ||
      height > 250 ||
      weight < 20 ||
      weight > 250 ||
      age < 5 ||
      age > 120
    ) {
      setError("Please enter valid values!");
      return;
    }
    const bmiValue = weight / Math.pow(height / 100, 2);
    setBmi(bmiValue);
    setCategory(getBMICategory(bmiValue));
    setShowResult(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.root}>
          <View style={styles.heroCard} accessible accessibilityRole="header">
            <Text style={styles.heroTitle}>BMI Calculator</Text>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your profile</Text>
            <Text style={styles.sectionHint}>
              Pick what fits you best so we can personalize the result.
            </Text>
          </View>

          <View style={styles.row}>
            {GENDERS.map((g) => (
              <Pressable
                key={g.key}
                style={[
                  styles.card,
                  styles.genderCard,
                  gender === g.key && styles.cardActive,
                ]}
                onPress={() => setGender(g.key as "male" | "female")}
                accessibilityRole="button"
                accessibilityState={{ selected: gender === g.key }}
                accessibilityLabel={`Select ${g.label}`}
              >
                <Text style={styles.genderIcon}>{g.icon}</Text>
                <Text style={styles.genderLabel}>{g.label}</Text>
                <Text style={styles.cardHint}>Tap to choose</Text>
              </Pressable>
            ))}
          </View>

          <View
            style={[styles.card, styles.heightCard]}
            accessibilityRole="adjustable"
          >
            <View style={styles.labelRow}>
              <Text style={styles.label}>Height</Text>
              <Text style={styles.labelHint}>100 cm — 220 cm</Text>
            </View>
            <Text style={styles.heightValue}>
              {height} <Text style={styles.unit}>cm</Text>
            </Text>
            <Slider
              minimumValue={100}
              maximumValue={220}
              value={height}
              step={1}
              onValueChange={setHeight}
              minimumTrackTintColor="#22d3ee"
              maximumTrackTintColor="#233554"
              thumbTintColor="#22d3ee"
            />
            <Text style={styles.sliderHint}>
              Slide to match your current height.
            </Text>
          </View>

          <View style={styles.row}>
            <View style={[styles.card, styles.valueCard]}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Weight</Text>
                <Text style={styles.labelHint}>kg</Text>
              </View>
              <Text style={styles.value}>{weight}</Text>
              <View style={styles.valueRow}>
                <TouchableOpacity
                  style={styles.circleBtn}
                  onPress={() => setWeight((w) => Math.max(20, w - 1))}
                  accessibilityRole="button"
                  accessibilityLabel="Decrease weight by one kilogram"
                >
                  <Text style={styles.circleBtnText}>-</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.circleBtn}
                  onPress={() => setWeight((w) => Math.min(250, w + 1))}
                  accessibilityRole="button"
                  accessibilityLabel="Increase weight by one kilogram"
                >
                  <Text style={styles.circleBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={[styles.card, styles.valueCard]}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Age</Text>
                <Text style={styles.labelHint}>years</Text>
              </View>
              <Text style={styles.value}>{age}</Text>
              <View style={styles.valueRow}>
                <TouchableOpacity
                  style={styles.circleBtn}
                  onPress={() => setAge((a) => Math.max(5, a - 1))}
                  accessibilityRole="button"
                  accessibilityLabel="Decrease age by one year"
                >
                  <Text style={styles.circleBtnText}>-</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.circleBtn}
                  onPress={() => setAge((a) => Math.min(120, a + 1))}
                  accessibilityRole="button"
                  accessibilityLabel="Increase age by one year"
                >
                  <Text style={styles.circleBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {error ? (
            <Text style={styles.error} accessibilityLiveRegion="polite">
              {error}
            </Text>
          ) : null}

          <Pressable
            style={({ pressed }) => [
              styles.calcBtn,
              pressed && styles.calcBtnPressed,
            ]}
            onPress={handleCalculate}
            accessibilityRole="button"
            accessibilityLabel="Calculate your body mass index"
          >
            <Text style={styles.calcBtnText}>Calculate BMI</Text>
            <Text style={styles.calcBtnSubtext}>
              Instant result based on WHO guidance
            </Text>
          </Pressable>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>How to read your result</Text>
            <Text style={styles.infoText}>
              A BMI between 18.5 and 24.9 is generally considered healthy for
              most adults. Talk to a healthcare provider for personal advice.
            </Text>
          </View>
        </View>
      </ScrollView>

      <Modal visible={showResult} animationType="slide" transparent>
        <View style={styles.modalBg}>
          <View style={styles.resultCard} accessible>
            <Text style={styles.resultTitle}>Your result</Text>
            <Text style={[styles.bmiValue, { color: category?.color }]}>
              {bmi.toFixed(2)}
            </Text>
            <Text style={[styles.bmiCategory, { color: category?.color }]}>
              {category?.label}
            </Text>
            <View style={styles.resultDetails}>
              <Text style={styles.resultHint}>
                Healthy range (WHO): 18.5 - 24.9
              </Text>
              <Text style={styles.resultHint}>
                Consider lifestyle factors beyond BMI.
              </Text>
            </View>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setShowResult(false)}
              accessibilityRole="button"
            >
              <Text style={styles.closeBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0A152A",
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 32,
  },
  root: {
    flex: 1,
    gap: 18,
    paddingTop: 24,
  },
  heroCard: {
    backgroundColor: "#0F1F3D",
    borderRadius: 18,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 6,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  heroTitle: {
    color: "#E6F1FF",
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 8,
  },
  heroSubtitle: {
    color: "#C5D3F0",
    fontSize: 16,
    lineHeight: 22,
  },
  pillRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
    flexWrap: "wrap",
  },
  pill: {
    backgroundColor: "#13294D",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "rgba(100,255,218,0.35)",
  },
  pillText: {
    color: "#9FE8FF",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  sectionHeader: {
    gap: 4,
    paddingHorizontal: 2,
  },
  sectionTitle: {
    color: "#E6F1FF",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.6,
  },
  sectionHint: {
    color: "#9FB2D9",
    fontSize: 14,
    lineHeight: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
    flexWrap: "wrap",
  },
  card: {
    backgroundColor: "#112240",
    borderRadius: 18,
    padding: 20,
    flex: 1,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
    marginHorizontal: 2,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  genderCard: {
    flexDirection: "column",
    gap: 8,
    minWidth: 120,
  },
  cardActive: {
    borderWidth: 2,
    borderColor: "#0EA5E9",
    backgroundColor: "#173A5E",
  },
  genderIcon: {
    fontSize: 38,
    color: "#E6F1FF",
    marginBottom: 2,
  },
  genderLabel: {
    color: "#E6F1FF",
    fontSize: 18,
    fontWeight: "600",
  },
  cardHint: {
    color: "#9FB2D9",
    fontSize: 12,
  },
  heightCard: {
    paddingBottom: 12,
  },
  label: {
    color: "#7DD3FC",
    fontSize: 15,
    marginBottom: 6,
    fontWeight: "600",
    letterSpacing: 1,
  },
  labelRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  labelHint: {
    color: "#9FB2D9",
    fontSize: 13,
  },
  heightValue: {
    color: "#E6F1FF",
    fontSize: 38,
    fontWeight: "bold",
    marginBottom: 2,
  },
  sliderHint: {
    color: "#9FB2D9",
    fontSize: 13,
    marginTop: 4,
    alignSelf: "flex-start",
  },
  unit: {
    fontSize: 18,
    color: "#7DD3FC",
  },
  valueCard: {
    marginHorizontal: 2,
    gap: 8,
  },
  value: {
    color: "#E6F1FF",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 2,
  },
  valueRow: {
    flexDirection: "row",
    gap: 16,
    marginTop: 4,
  },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#173A5E",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#0EA5E9",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 3,
  },
  circleBtnText: {
    color: "#64FFDA",
    fontSize: 26,
    fontWeight: "bold",
    marginTop: -2,
  },
  calcBtn: {
    marginTop: 6,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#2563EB",
    paddingVertical: 16,
    paddingHorizontal: 16,
    alignItems: "center",
    alignSelf: "stretch",
    shadowColor: "#0EA5E9",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 4,
  },
  calcBtnPressed: {
    transform: [{ translateY: 1 }],
    opacity: 0.9,
  },
  calcBtnText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  calcBtnSubtext: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    marginTop: 4,
    letterSpacing: 0.3,
  },
  error: {
    color: "#FF1744",
    fontSize: 16,
    marginTop: 8,
    textAlign: "center",
    fontWeight: "600",
  },
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(10,25,47,0.92)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  resultCard: {
    backgroundColor: "#112240",
    borderRadius: 22,
    padding: 32,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 18,
    elevation: 10,
    minWidth: 280,
    maxWidth: 350,
  },
  resultTitle: {
    color: "#7DD3FC",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    letterSpacing: 1,
  },
  bmiValue: {
    fontSize: 48,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#64FFDA",
  },
  bmiCategory: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 18,
    letterSpacing: 1,
  },
  resultDetails: {
    gap: 6,
    marginBottom: 16,
    alignSelf: "stretch",
  },
  resultHint: {
    color: "#9FB2D9",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  closeBtn: {
    marginTop: 8,
    backgroundColor: "#0EA5E9",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 32,
    alignItems: "center",
  },
  closeBtnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  infoCard: {
    backgroundColor: "#0F1F3D",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(100,255,218,0.2)",
    gap: 6,
  },
  infoTitle: {
    color: "#E6F1FF",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  infoText: {
    color: "#C5D3F0",
    fontSize: 14,
    lineHeight: 20,
  },
});
