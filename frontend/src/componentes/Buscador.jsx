import React from "react";
import { Search } from "lucide-react";
import "../css/Buscador.css";

function Buscador({ valor, onCambiar }) {
  return (
    <div className="buscador">
      <Search size={18} color="#64748B" className="buscador-icono" />
      <input
        type="text"
        value={valor}
        onChange={(e) => onCambiar(e.target.value)}
        placeholder="Buscar por nombre o raza..."
        className="buscador-input"
      />
    </div>
  );
}

export default Buscador;
