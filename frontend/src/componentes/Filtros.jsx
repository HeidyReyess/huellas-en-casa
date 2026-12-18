import React from "react";
import { LayoutGrid, Calendar, PawPrint, Star, SlidersHorizontal } from "lucide-react";
import { TIPOS, EDADES, RAZAS } from "./datos";
import "../css/Filtros.css";

function SelectFiltro({ icono: Icono, etiqueta, opciones, valor, onChange }) {
  return (
    <div className="filtro-select-wrapper">
      <Icono size={17} className="filtro-select-icono" />
      <div className="filtro-select-inner">
        <span className="filtro-select-label">{etiqueta}</span>
        <select
          value={valor}
          onChange={(e) => onChange(e.target.value)}
          className="filtro-select"
        >
          {opciones.map((op) => (
            <option key={op} value={op}>{op}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

function Filtros({
  tipo, edad, raza, caracteristica,
  onCambiarTipo, onCambiarEdad, onCambiarRaza, onCambiarCaracteristica,
  onLimpiar
}) {
  return (
    <>
      <SelectFiltro
        icono={LayoutGrid}
        etiqueta="Tipo"
        opciones={TIPOS}
        valor={tipo}
        onChange={onCambiarTipo}
      />
      <SelectFiltro
        icono={Calendar}
        etiqueta="Edad"
        opciones={EDADES}
        valor={edad}
        onChange={onCambiarEdad}
      />
      <SelectFiltro
        icono={PawPrint}
        etiqueta="Raza"
        opciones={RAZAS}
        valor={raza}
        onChange={onCambiarRaza}
      />
      <SelectFiltro
        icono={Star}
        etiqueta="Características"
        opciones={["Todas", "Tranquila", "Activa", "Sociable", "Ideal apartamento"]}
        valor={caracteristica}
        onChange={onCambiarCaracteristica}
      />
      <button
        type="button"
        className="filtro-btn-limpiar"
        onClick={onLimpiar}
      >
        <SlidersHorizontal size={15} />
        <span>Limpiar filtros</span>
      </button>
    </>
  );
}

export default Filtros;
