from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI()

# Configuración de CORS para permitir solicitudes desde React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], # Reemplaza con la URL de tu app de React
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

API_KEY = "6f7df200559f9218d46fc10098655783"
BASE_URL = "http://api.openweathermap.org/data/2.5/weather"

@app.get("/weather/{city}")
def get_weather(city: str):
    params = {
        "q": city,
        "appid": API_KEY,
        "units": "metric", # Para obtener la temperatura en Celsius
        "lang": "es"     # Para obtener la descripción en español
    }

    try:
        response = requests.get(BASE_URL, params=params)
        response.raise_for_status() # Lanza un error para códigos de estado 4xx/5xx
        data = response.json()

        # Extraer solo la información que necesitas
        weather_data = {
            "city": data["name"],
            "temperature": data["main"]["temp"],
            "description": data["weather"][0]["description"],
            "icon": data["weather"][0]["icon"]
        }
        return weather_data
    except requests.exceptions.HTTPError as err:
        if response.status_code == 404:
            raise HTTPException(status_code=404, detail="Ciudad no encontrada")
        else:
            raise HTTPException(status_code=500, detail=f"Error en la API externa: {err}")