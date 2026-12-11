import { API_CONFIG } from "../config/api.config";
import { ApiRespuestaCompuerta } from "../types/compuerta.types";

async function peticionApi<T>(
  endpoint: string,
  method: "GET" | "POST"
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT_MS);

  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      signal: controller.signal,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.detail || `Error HTTP ${response.status}`);
    }

    return data as T;
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Tiempo de espera agotado al contactar la API.");
    }
    if (error instanceof Error) {
      throw new Error(error.message);
    }
    throw new Error("Error desconocido de conexión con la API.");
  } finally {
    clearTimeout(timer);
  }
}

export const compuertaService = {
  consultarEstado: () => peticionApi<ApiRespuestaCompuerta>("/estado", "GET"),
  abrirCompuerta: () => peticionApi<ApiRespuestaCompuerta>("/abrir", "POST"),
  cerrarCompuerta: () => peticionApi<ApiRespuestaCompuerta>("/cerrar", "POST"),
  abrirPorTiempo: (segundos: number) =>
    peticionApi<ApiRespuestaCompuerta>(`/abrir/${segundos}`, "POST"),
};
