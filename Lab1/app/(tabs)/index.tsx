import { Colors } from "@/constants/Colors";
import { Image, StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>I Am Rich</Text>
      <Image
        source={require("@/assets/images/dollar.jpg")}
        style={styles.reactLogo}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.light.tint,
  },
  reactLogo: {
    marginTop: 20,
    width: 200,
    height: 200,
    resizeMode: "center",
    borderBlockColor: "blue",
    borderWidth: 2,
    borderRadius: 50,
  },
});
