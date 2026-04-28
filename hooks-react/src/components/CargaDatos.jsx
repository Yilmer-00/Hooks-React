import { useEffect, useState } from "react";

function CargaDatos() {
  const [mensaje, setMensaje] = useState("Cargando...");

  useEffect(() => {
    setTimeout(() => {
      setMensaje("Datos cargados");
    }, 2000);
  }, []);

  return <h2>{mensaje}</h2>;
}

export default CargaDatos;