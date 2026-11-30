import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface BotonProps {
  texto: string;
  alPresionar: () => void;
  deshabilitado?: boolean;
}

function Boton({ texto, alPresionar, deshabilitado = false }: BotonProps) {
  return (
    <TouchableOpacity
      style={[estilos.boton, deshabilitado && estilos.deshabilitado]}
      onPress={alPresionar}
      disabled={deshabilitado}
    >
      {/* Color fijo: el botón conserva fondo verde en modo claro y oscuro */}
      <Text style={estilos.texto}>{texto}</Text>
    </TouchableOpacity>
  );
}

export default Boton;

const estilos = StyleSheet.create({
  boton: {
    backgroundColor: "#2e7d32",
    borderRadius: 5,
    paddingVertical: 8,
    paddingHorizontal: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  deshabilitado: {
    opacity: 0.4,
  },
  texto: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
