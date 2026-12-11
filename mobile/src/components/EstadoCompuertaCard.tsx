import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { EstadoCompuertaData } from "../types/compuerta.types";

interface Props {
  estadoData: EstadoCompuertaData | null;
  cargando: boolean;
  onConsultarEstado: () => void;
  onAbrir: () => void;
  onCerrar: () => void;
}

export const EstadoCompuertaCard: React.FC<Props> = ({
  estadoData,
  cargando,
  onConsultarEstado,
  onAbrir,
  onCerrar,
}) => {
  const estaAbierta = estadoData?.estado === "ABIERTA";

  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>Estado de la Compuerta</Text>

      <View
        style={[
          styles.badge,
          { backgroundColor: estaAbierta ? "#16A34A" : "#DC2626" },
        ]}
      >
        <Text style={styles.badgeText}>
          {estadoData
            ? `${estadoData.estado} (${estadoData.angulo}°)`
            : "SIN CONSULTAR"}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.btnSecundario}
        onPress={onConsultarEstado}
        disabled={cargando}
      >
        <Text style={styles.btnSecundarioText}>Actualizar Estado (GET)</Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.btnAccion, styles.btnAbrir]}
          onPress={onAbrir}
          disabled={cargando}
        >
          <Text style={styles.btnTexto}>Abrir</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btnAccion, styles.btnCerrar]}
          onPress={onCerrar}
          disabled={cargando}
        >
          <Text style={styles.btnTexto}>Cerrar</Text>
        </TouchableOpacity>
      </View>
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
    gap: 12,
  },
  titulo: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },
  btnSecundario: {
    backgroundColor: "#27272A",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  btnSecundarioText: {
    color: "#E4E4E7",
    fontWeight: "600",
    fontSize: 14,
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  btnAccion: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: "center",
  },
  btnAbrir: {
    backgroundColor: "#15803D",
  },
  btnCerrar: {
    backgroundColor: "#B91C1C",
  },
  btnTexto: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },
});
