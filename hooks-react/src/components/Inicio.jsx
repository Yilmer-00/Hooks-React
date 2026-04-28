import { useNavigate } from "react-router-dom";

function Inicio() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Inicio</h1>
      <button onClick={() => navigate("/login")}>
        Ir a Login
      </button>
    </div>
  );
}

export default Inicio;