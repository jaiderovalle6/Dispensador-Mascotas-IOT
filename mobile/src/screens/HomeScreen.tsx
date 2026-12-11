import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { compuertaService } from "../services/compuerta.service";
import { EstadoCompuertaData } from "../types/compuerta.types";
import { EstadoCompuertaCard } from "../components/EstadoCompuertaCard";
import { ControlTemporizadoCard } from "../components/ControlTemporizadoCard";
import { API_CONFIG } from "../config/api.config";

export const HomeScreen: React.FC = () => {
  const [estadoData, setEstadoData] = useState<EstadoCompuertaData | null>(null);
  const [cargando, setCargando] = useState(false);
  const [conectado, setConectado] = useState<boolean | null>(null);
  const [mensaje, setMensaje] = useState<string>(
    "Listo para consultar el dispensador."
  );
  const [esError, setEsError] = useState(false);

  const ejecutarAccion = async (
    accion: () => Promise<{ mensaje: string; data: EstadoCompuertaData }>
  ) => {
    setCargando(true);
    setEsError(false);
    try {
      const res = await accion();
      setEstadoData(res.data);
      setConectado(true);
      setMensaje(res.mensaje);
    } catch (error: unknown) {
      setConectado(false);
      setEsError(true);
      setMensaje(
        error instanceof Error ? error.message : "No se pudo conectar con la API."
      );
    } finally {
      setCargando(false);
    }
  };

  const handleConsultarEstado = () =>
    ejecutarAccion(() => compuertaService.consultarEstado());

  const handleAbrir = () =>
    ejecutarAccion(() => compuertaService.abrirCompuerta());

  const handleCerrar = () =>
    ejecutarAccion(() => compuertaService.cerrarCompuerta());

  const handleAbrirPorTiempo = (segundos: number) => {
    if (segundos <= 0) {
      setEsError(true);
      setMensaje("Ingresa un número de segundos mayor que 0.");
      return;
    }
    ejecutarAccion(() => compuertaService.abrirPorTiempo(segundos));
  };

  useEffect(() => {
    handleConsultarEstado();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.headerTitle}>Dispensador IoT</Text>
        <Text style={styles.headerSubtitle}>
          API:{" "}
          {conectado === null
            ? "Verificando..."
            : conectado
            ? "Conectada"
            : "Sin conexión"}
        </Text>
        <Text style={styles.urlHint}>{API_CONFIG.BASE_URL}</Text>

        <EstadoCompuertaCard
          estadoData={estadoData}
          cargando={cargando}
          onConsultarEstado={handleConsultarEstado}
          onAbrir={handleAbrir}
          onCerrar={handleCerrar}
        />

        <ControlTemporizadoCard
          cargando={cargando}
          onAbrirPorTiempo={handleAbrirPorTiempo}
        />

        <View
          style={[
            styles.feedbackBox,
            { borderColor: esError ? "#EF4444" : "#22C55E" },
          ]}
        >
          {cargando && (
            <ActivityIndicator color="#EF4444" style={{ marginBottom: 6 }} />
          )}
          <Text
            style={[
              styles.feedbackText,
              { color: esError ? "#FCA5A5" : "#86EFAC" },
            ]}
          >
            {mensaje}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#09090B",
  },
  content: {
    padding: 18,
    gap: 14,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "800",
  },
  headerSubtitle: {
    color: "#E4E4E7",
    fontSize: 14,
    fontWeight: "600",
  },
  urlHint: {
    color: "#71717A",
    fontSize: 12,
    marginBottom: 4,
  },
  feedbackBox: {
    backgroundColor: "#141416",
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
  },
  feedbackText: {
    fontSize: 13.5,
    fontWeight: "500",
  },
});
