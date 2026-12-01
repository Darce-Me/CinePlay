import Header from "@/components/Header";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View } from "react-native";

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={["#000000", "#000000", "#ff0000de"]}
      style={styles.container}
    >
      <View>
        <Header />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
