import { useState } from "react";

function NombreUsuario() {
  const [nombre, setNombre] = useState("");

  return (
    <div>
      <h2>Escribe tu nombre:</h2>
      <input
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <p>Hola: {nombre}</p>
    </div>
  );
}

export default NombreUsuario;