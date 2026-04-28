import { BrowserRouter, Routes, Route } from "react-router-dom";
import Inicio from "./components/Inicio";
import Login from "./components/Login";
import NombreUsuario from "./components/NombreUsuario";
import CargaDatos from "./components/CargaDatos";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/usuario" element={<NombreUsuario />} />
        <Route path="/carga" element={<CargaDatos />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;