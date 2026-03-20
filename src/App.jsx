import { useState } from "react";

function App() {
  const [datetime, setDatetime] = useState("");
  const [movie, setMovie] = useState("");
  const [error, setError] = useState("");

  const obtenerDatetime = async () => {
    try {
      setError("");
      const response = await fetch("http://localhost:3000/datetime");

      if (!response.ok) {
        throw new Error("No se pudo obtener la fecha y hora");
      }

      const data = await response.json();
      setDatetime(data.datetime);
    } catch (err) {
      setError(err.message);
      setDatetime("");
    }
  };

  const obtenerMovie = async () => {
    try {
      setError("");
      const response = await fetch("http://localhost:3000/movie");

      if (!response.ok) {
        throw new Error("No se pudo obtener la película");
      }

      const data = await response.json();
      setMovie(data.movie);
    } catch (err) {
      setError(err.message);
      setMovie("");
    }
  };

  return (
    <div className="app">
      <div className="card">
        <h1>Laboratorio 3 - Diego Cordón 1094021</h1>
        <p className="subtitle">Frontend en React para LAB 3 con fetch</p>

        <div className="section">
          <h2>Fecha y hora del servidor</h2>
          <button onClick={obtenerDatetime}>Obtener fecha y hora</button>
          <div className="result">
            {datetime ? datetime : "Aún no se ha consultado la fecha y hora."}
          </div>
        </div>

        <div className="section">
          <h2>Película aleatoria</h2>
          <button onClick={obtenerMovie}>Obtener película</button>
          <div className="result">
            {movie ? movie : "Aún no se ha consultado una película."}
          </div>
        </div>

        {error && <div className="error">Error: {error}</div>}
      </div>
    </div>
  );
}

export default App;