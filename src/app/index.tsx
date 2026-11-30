import TarjetaPadre from "@/components/TarjetaPadre";
import { StyleSheet, Text, View } from "react-native";

const Inicio = () => {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>App Sena</Text>
      <TarjetaPadre />
    </View>
  );
};

export default Inicio;

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
  titulo: {
    color: "#54c934",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
