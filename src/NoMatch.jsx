import { useNavigate } from "react-router";

export default function NoMatch() {
  const navigate = useNavigate();

  return (
    <div>
      <h2 id="info">Ruta no encontrada</h2>
      <button id="volver" onClick={() => navigate("/")}>
        Volver
      </button>
    </div>
  );
}
