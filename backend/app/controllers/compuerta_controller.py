import asyncio
from fastapi import HTTPException
from app.config.settings import settings
from app.services.arduino_service import ArduinoService, ArduinoServiceError, arduino_service


class CompuertaController:
    def __init__(self, service: ArduinoService):
        self.service = service
        self._estado_actual = {"estado": "CERRADA", "angulo": settings.angulo_cerrado}

    def obtener_estado(self) -> dict:
        return {
            "status": True,
            "mensaje": "Estado actual de la compuerta",
            "data": dict(self._estado_actual),
            "error": None,
        }

    def abrir_compuerta(self) -> dict:
        try:
            respuesta = self.service.enviar_comando("a")
        except ArduinoServiceError as exc:
            raise HTTPException(status_code=500, detail=str(exc)) from exc

        self._estado_actual = {"estado": "ABIERTA", "angulo": settings.angulo_abierto}
        return {
            "status": True,
            "mensaje": "Orden de apertura enviada",
            "data": dict(self._estado_actual),
            "respuesta_arduino": respuesta,
            "error": None,
        }

    def cerrar_compuerta(self) -> dict:
        try:
            respuesta = self.service.enviar_comando("c")
        except ArduinoServiceError as exc:
            raise HTTPException(status_code=500, detail=str(exc)) from exc

        self._estado_actual = {"estado": "CERRADA", "angulo": settings.angulo_cerrado}
        return {
            "status": True,
            "mensaje": "Orden de cierre enviada",
            "data": dict(self._estado_actual),
            "respuesta_arduino": respuesta,
            "error": None,
        }

    async def abrir_por_tiempo(self, segundos: float) -> dict:
        if segundos <= 0:
            raise HTTPException(
                status_code=400,
                detail="El parámetro 'segundos' debe ser mayor que 0.",
            )

        apertura = self.abrir_compuerta()
        await asyncio.sleep(segundos)
        cierre = self.cerrar_compuerta()

        return {
            "status": True,
            "mensaje": f"Compuerta abierta durante {segundos} segundos y cerrada automáticamente",
            "data": dict(self._estado_actual),
            "respuesta_arduino_apertura": apertura["respuesta_arduino"],
            "respuesta_arduino_cierre": cierre["respuesta_arduino"],
            "error": None,
        }


compuerta_controller = CompuertaController(arduino_service)