import { LinearGradient } from "expo-linear-gradient";
import { Image, ImageSourcePropType, StyleSheet, Text } from "react-native";

type PosterProps = {
  endereco: ImageSourcePropType;
  nome: string;
  genero: string;
  duracao: string;
  horario: string;
  disponibilidade: boolean;
};

export default function Posters({
  endereco,
  nome,
  genero,
  duracao,
  horario,
  disponibilidade,
}: PosterProps) {
  return (
    <LinearGradient
      colors={["#ff0000de", "#000000", "#000000"]}
      style={styles.card}
    >
      <Image style={styles.cartaz} source={endereco} />
      <Text style={styles.titulo}>{nome}</Text>
      <Text style={styles.genero}>{genero}</Text>
      <Text style={styles.horario}>{horario}</Text>
      <Text style={styles.duracao}>{duracao}</Text>
      <Text
        style={{
          color: disponibilidade ? "green" : "red",
        }}
      >
        {disponibilidade ? "Ingressos disponíveis" : "Sessão esgotada"}
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 12,
    marginTop: 16,
    marginBottom: 8,
    marginRight: 10,
    marginLeft: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 8,
  },
  genero: {
    fontSize: 15,
    color: "#ffffff",
    lineHeight: 23,
    marginBottom: 5,
  },
  duracao: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 5,
  },
  horario: {
    fontSize: 18,
    color: "#ffffff",
    marginBottom: 5,
  },
  cartaz: {
    width: 150,
    height: 200,
  },
});
