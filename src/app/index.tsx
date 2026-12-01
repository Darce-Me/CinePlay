import Header from "@/components/Header";
import MovieCard from "@/components/MovieCard";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <LinearGradient colors={["#000000", "#000000"]} style={styles.container}>
      <ScrollView>
        <Header />
        <MovieCard
          endereco={require("@/assets/images/Shrek32.jpg")}
          nome="Star Shrek"
          genero="Comedia"
          horario="22:15"
          duracao="4h57"
          disponibilidade={true}
        />
        <MovieCard
          endereco={require("@/assets/images/Sonico.jpg")}
          nome="Sonico o ouriço"
          genero="Ação"
          horario="00:00"
          duracao="1h00"
          disponibilidade={false}
        />
        <MovieCard
          endereco={require("@/assets/images/Symdrome de WallStreet.png")}
          nome="Symdrome de Wall Street"
          genero="Drama"
          horario="14:22"
          duracao="2h22"
          disponibilidade={true}
        />
        <MovieCard
          endereco={require("@/assets/images/TaxadorSemFuturo.jpg")}
          nome="Taxador Sem Futuro"
          genero="Ficção Científica"
          horario="13:13"
          duracao="13h13"
          disponibilidade={false}
        />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
