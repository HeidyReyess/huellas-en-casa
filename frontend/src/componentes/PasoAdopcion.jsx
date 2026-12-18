import React from "react";
import "../css/PasoAdopcion.css";

function PasoAdopcion({ numero, colorNumero, imagen, alt, titulo, texto }) {
  return (
    <div className="paso-card">
      {/* Círculo con el número que sobresale en la esquina superior izquierda */}
      <div className={`paso-badge-circulo badge-${colorNumero}`}>
        {numero}
      </div>

      <div className="paso-icono-wrapper">
        <img src={imagen} alt={alt || titulo} className="paso-icono-img" />
      </div>

      <h3 className="paso-card-titulo">{titulo}</h3>
      <p className="paso-card-texto">{texto}</p>
    </div>
  );
}

export default PasoAdopcion;
