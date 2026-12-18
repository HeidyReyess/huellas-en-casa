import React from "react";
import { PawPrint } from "lucide-react";
import TarjetaMascota from "./TarjetaMascota";
import "../css/ListaMascotas.css";

function ListaMascotas({ mascotas, esAdmin, onAbrir, onAdoptar, onEditar }) {
  if (mascotas.length === 0) {
    return (
      <div className="lista-vacia">
        <PawPrint size={44} color="#94A3B8" />
        <p>No encontramos mascotas con esos filtros. Prueba ajustando la búsqueda.</p>
      </div>
    );
  }

  return (
    <div className="lista-grid">
      {mascotas.map((mascota) => (
        <TarjetaMascota
          key={mascota.id}
          mascota={mascota}
          esAdmin={esAdmin}
          onAbrir={onAbrir}
          onAdoptar={onAdoptar}
          onEditar={onEditar}
        />
      ))}
    </div>
  );
}

export default ListaMascotas;
