import { useState, useEffect } from 'react'; // Importa useEffect
import './App.css';

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true); // Nuevo estado para indicar que está cargando

  const API_URL = 'http://127.0.0.1:8000/weather';
  const CITY = 'Tuxtla Gutierrez, MX'; // Ciudad por defecto

  useEffect(() => {
    const fetchWeather = async () => {
      setError('');
      setLoading(true);

      try {
        const response = await fetch(`${API_URL}/${CITY}`);
        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.detail || 'Error al obtener el clima.');
        }
        const data = await response.json();
        setWeather(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []); // El array vacío asegura que esto solo se ejecute una vez al cargar el componente

  return (
    <div className="App">
      <h1>Clima en {CITY}</h1>

      {loading && <p>Cargando datos del clima...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && weather && (
        <div className="weather-card">
          <h2>{weather.city}</h2>
          <p>{weather.description}</p>
          <img
            src={`http://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.description}
          />
          <h3>{weather.temperature}°C</h3>
        </div>
      )}
    </div>
  );
}

export default App;