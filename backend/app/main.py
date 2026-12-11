from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.compuerta_routes import router as compuerta_router

app = FastAPI(title="API Dispensador de Comida para Mascotas", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(compuerta_router)