import { useState } from "react";
import { StyleSheet } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import Boton from "./Boton";

const NOMBRE_PRODUCTO = "Cuaderno Argollado";
const VALOR_UNITARIO = 8500; // número, sin símbolos de moneda

const formatoCOP = (valor: number) => `$ ${valor.toLocaleString("es-CO")} COP`;

function TarjetaPadre() {
  const [cantidad, setCantidad] = useState(0);

  const valorTotal = cantidad * VALOR_UNITARIO;

  const aumentarCantidad = () => setCantidad((c) => c + 1);
  const disminuirCantidad = () => setCantidad((c) => Math.max(0, c - 1));

  return (
    <ThemedView style={estilos.contenedor}>
      <ThemedView type="backgroundElement" style={estilos.tarjeta}>
        <ThemedText type="subtitle" style={estilos.nombre}>
          {NOMBRE_PRODUCTO}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={estilos.precio}>
          Valor unitario: {formatoCOP(VALOR_UNITARIO)}
        </ThemedText>

        <ThemedView type="backgroundElement" style={estilos.controles}>
          <Boton
            texto="−"
            alPresionar={disminuirCantidad}
            deshabilitado={cantidad === 0}
          />
          <ThemedText type="subtitle" style={estilos.cantidadTexto}>
            {cantidad}
          </ThemedText>
          <Boton texto="+" alPresionar={aumentarCantidad} />
        </ThemedView>
      </ThemedView>

      <ThemedView style={estilos.resumenCard}>
        <ThemedText type="defaultSemiBold">Resumen del Pedido</ThemedText>
        <ThemedText>Cantidad total: {cantidad}</ThemedText>
        <ThemedText>Total a pagar: {formatoCOP(valorTotal)}</ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

export default TarjetaPadre;

const estilos = StyleSheet.create({
  contenedor: {
    width: "100%",
    alignItems: "center",
  },
  tarjeta: {
    padding: 20,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    gap: 8,
  },
  nombre: {
    fontSize: 24,
    lineHeight: 32,
    textAlign: "center",
  },
  precio: {
    marginBottom: 10,
  },
  controles: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  cantidadTexto: {
    fontSize: 24,
    lineHeight: 32,
    minWidth: 40,
    textAlign: "center",
  },
  resumenCard: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    width: "100%",
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#2e7d32",
    gap: 4,
  },
});
