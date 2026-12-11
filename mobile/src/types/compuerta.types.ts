export type EstadoCompuertaTexto = "ABIERTA" | "CERRADA";

export interface EstadoCompuertaData {
  estado: EstadoCompuertaTexto;
  angulo: number;
}

export interface ApiRespuestaCompuerta {
  status: boolean;
  mensaje: string;
  data: EstadoCompuertaData;
  respuesta_arduino?: string;
  respuesta_arduino_apertura?: string;
  respuesta_arduino_cierre?: string;
  error: string | null;
}
