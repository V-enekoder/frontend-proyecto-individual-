import { useState } from "react";
import "./App.css";

function App() {
  // Estado para guardar el mensaje que viene del backend
  const [mensaje, setMensaje] = useState<string>("");
  // Estado para mostrar si está cargando
  const [loading, setLoading] = useState<boolean>(false);

  // Tu URL de Render (Asegúrate que no tenga un "/" al final)
  const API_URL = "https://backend-proyecto-individual-z292.onrender.com";

  const obtenerMensaje = async () => {
    setLoading(true);
    try {
      // Hacemos la petición al backend
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }

      // Como tu backend devuelve c.String, usamos .text() en lugar de .json()
      const texto = await response.text();

      setMensaje(texto);
    } catch (error) {
      console.error("Error conectando al backend:", error);
      setMensaje("Error al conectar con el servidor 😢");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "50px",
        fontFamily: "Arial",
      }}
    >
      <h1>Conexión Frontend - Backend</h1>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={obtenerMensaje}
          disabled={loading}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: loading ? "not-allowed" : "pointer",
            backgroundColor: "#646cff",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          {loading ? "Cargando..." : "Saludar al Backend"}
        </button>
      </div>

      {mensaje && (
        <div
          style={{
            padding: "20px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            backgroundColor: "#f9f9f9",
          }}
        >
          <strong>Respuesta del servidor:</strong>
          <p style={{ fontSize: "24px", color: "#333" }}>{mensaje}</p>
        </div>
      )}
    </div>
  );
}

export default App;
