import time
import serial
from app.config.settings import settings


class ArduinoServiceError(Exception):
    pass


class ArduinoService:
    def __init__(
        self,
        puerto: str,
        baudios: int,
        timeout: float,
        delay_reinicio: float,
        simular: bool = False,
    ):
        self.puerto = puerto
        self.baudios = baudios
        self.timeout = timeout
        self.delay_reinicio = delay_reinicio
        self.simular = simular

    def enviar_comando(self, comando: str) -> str:
        if self.simular:
            accion = "ABRIR (90°)" if comando.lower() == "a" else "CERRAR (0°)"
            print(f"[SIMULACIÓN SERIAL] Comando '{comando}' -> {accion}")
            return f"SIMULADO_OK:{comando}"

        try:
            with serial.Serial(self.puerto, self.baudios, timeout=self.timeout) as arduino:
                time.sleep(self.delay_reinicio)
                arduino.reset_input_buffer()
                arduino.write(comando.encode("utf-8"))
                return arduino.readline().decode(errors="ignore").strip()
        except serial.SerialException as exc:
            raise ArduinoServiceError(
                f"No se pudo comunicar con Arduino en {self.puerto}: {exc}"
            ) from exc


arduino_service = ArduinoService(
    puerto=settings.puerto_serial,
    baudios=settings.baudios,
    timeout=settings.timeout_serial,
    delay_reinicio=settings.delay_reinicio_arduino,
    simular=settings.simular_serial,
)