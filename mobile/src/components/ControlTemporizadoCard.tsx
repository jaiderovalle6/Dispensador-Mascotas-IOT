import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

interface Props {
  cargando: boolean;
  onAbrirPorTiempo: (segundos: number) => void;
}

export const ControlTemporizadoCard: React.FC<Props> = ({
  cargando,
  onAbrirPorTiempo,
}) => {
  const [segundosTexto, setSegundosTexto] = useState("3");

  const handlePress = () => {
    const valor = Number(segundosTexto.replace(",", "."));
    if (Number.isNaN(valor) || valor <= 0) {
      onAbrirPorTiempo(0);
      return;
    }
    onAbrirPorTiempo(valor);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>Apertura Automática por Tiempo</Text>
      <Text style={styles.subtitulo}>
        Abre la compuerta, espera los segundos indicados y cierra sola.
      </Text>

      <TextInput
        style={styles.input}
        value={segundosTexto}
        onChangeText={setSegundosTexto}
        keyboardType="numeric"
        placeholder="Ej. 3"
        placeholderTextColor="#71717A"
        editable={!cargando}
      />

      <TouchableOpacity
        style={styles.btnTemporizado}
        onPress={handlePress}
        disabled={cargando}
      >
        <Text style={styles.btnTexto}>
          {cargando ? "Procesando..." : "Abrir por Tiempo"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#141416",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#27272A",
    gap: 10,
  },
  titulo: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
  subtitulo: {
    color: "#A1A1AA",
    fontSize: 13,
  },
  input: {
    backgroundColor: "#09090B",
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#3F3F46",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  btnTemporizado: {
    backgroundColor: "#DC2626",
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 2,
  },
  btnTexto: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },
});
