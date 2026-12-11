from pydantic import BaseModel


class Settings(BaseModel):
    puerto_serial: str = "COM12"
    baudios: int = 9600
    timeout_serial: float = 2.0
    delay_reinicio_arduino: float = 2.0
    angulo_abierto: int = 90
    angulo_cerrado: int = 0
    simular_serial: bool = True


settings = Settings()