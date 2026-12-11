from fastapi import APIRouter
from app.controllers.compuerta_controller import compuerta_controller

router = APIRouter(prefix="/api/v1", tags=["Compuerta"])


@router.get("/estado")
def get_estado():
    return compuerta_controller.obtener_estado()


@router.post("/abrir")
def post_abrir():
    return compuerta_controller.abrir_compuerta()


@router.post("/cerrar")
def post_cerrar():
    return compuerta_controller.cerrar_compuerta()


@router.post("/abrir/{segundos}")
async def post_abrir_por_tiempo(segundos: float):
    return await compuerta_controller.abrir_por_tiempo(segundos)