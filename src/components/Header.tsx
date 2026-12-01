import { Image, StyleSheet, Text, View } from "react-native";

export default function Header() {
  return (
    <View style={styles.container}>
      <Image style={styles.logo} source={require("@/assets/images/Logo.png")} />
      <Text style={styles.slogan}>
        Pegue a pipoca, escolha um filme e aproveite a experiencia CinePlay!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#000000",
    padding: 20,
    borderBottomWidth: 5,
    borderColor: "#ff0000e0",
  },
  slogan: {
    color: "#ffffff",
  },
  logo: {
    width: 70,
    height: 50,
  },
});
