import React from "react";
import { PawPrint, Calendar, MapPin, Eye, CheckCircle2, Pencil, Cat, Dog, Rabbit } from "lucide-react";
import "../css/TarjetaMascota.css";

const ICONOS_TIPO = { Perro: Dog, Gato: Cat, Conejo: Rabbit };

function TarjetaMascota({ mascota, esAdmin, onAbrir, onAdoptar, onEditar }) {
  const estaDisponible = mascota.disponible !== false;
  const IconoTipo = ICONOS_TIPO[mascota.tipo] || PawPrint;
  const nombreTipo = mascota.tipo === "Otro" && mascota.tipoOtro ? mascota.tipoOtro : mascota.tipo;

  return (
    <div className="tarjeta">
      <div className="tarjeta-imagen">
        <img
          src={mascota.foto}
          alt={mascota.nombre}
          className="tarjeta-foto"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <span className={`tarjeta-badge ${estaDisponible ? "disponible" : "adoptada"}`}>
          <CheckCircle2 size={18} fill={estaDisponible ? "#2E9B1E" : "#E53E3E"} color="#ffffff" />
          {estaDisponible ? "Disponible" : "Adoptada"}
        </span>
      </div>

      <div className="tarjeta-info">
        <h3 className="tarjeta-nombre">
          <PawPrint size={24} fill="#1B2A4A" color="#1B2A4A" />
          {mascota.nombre}
        </h3>

        <p className="tarjeta-descripcion">{mascota.descripcion}</p>

        <div className="tarjeta-meta">
          <span className="tarjeta-meta-item">
            <IconoTipo size={18} /> {nombreTipo}
          </span>
          <span className="tarjeta-meta-sep" />
          <span className="tarjeta-meta-item">
            <Calendar size={17} /> {mascota.edadTexto}
          </span>
          {mascota.raza && (
            <>
              <span className="tarjeta-meta-sep" />
              <span className="tarjeta-meta-item">
                <MapPin size={17} /> {mascota.raza}
              </span>
            </>
          )}
        </div>

        <div className="tarjeta-botones">
          <button type="button" className="tarjeta-btn-ver" onClick={() => onAbrir(mascota)}>
            <Eye size={19} />
            <span>Ver detalles</span>
          </button>

          {esAdmin ? (
            <button type="button" className="tarjeta-btn-verde" onClick={() => onEditar(mascota)}>
              <Pencil size={17} />
              <span>Editar</span>
            </button>
          ) : (
            <button
              type="button"
              className="tarjeta-btn-verde"
              onClick={() => onAdoptar(mascota)}
              disabled={!estaDisponible}
            >
              <PawPrint size={18} fill="#ffffff" color="#ffffff" />
              <span>{estaDisponible ? "Adoptar" : "Adoptada"}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default TarjetaMascota;
