import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  X,
  PawPrint,
  Heart,
  Dog,
  Cat,
  Rabbit,
  Calendar,
  Ruler,
  Star,
  Home,
  Smile,
  Users,
  Zap,
  Sparkles,
  Send,
  Bookmark,
  CheckCircle
} from "lucide-react";
import { useAuth } from "../contexto/AuthContext";
import SolicitudAdopcion from "./SolicitudAdopcion";
import "../css/ModalMascota.css";

const ICONOS_TIPO = {
  Perro: Dog,
  Gato: Cat,
  Conejo: Rabbit
};

const obtenerIconoCaracteristica = (texto) => {
  const normalizado = String(texto || "").trim().toLowerCase();
  if (normalizado === "tranquila" || normalizado === "tranquilo") return Heart;
  if (normalizado === "ideal apartamento") return Home;
  if (normalizado === "cariñosa" || normalizado === "cariñoso") return Smile;
  if (normalizado === "sociable") return Users;
  if (normalizado === "activa" || normalizado === "activo") return Zap;
  if (normalizado === "juguetona" || normalizado === "juguetón") return Sparkles;
  return PawPrint;
};

function ModalMascota({ mascota, favorito, onToggleFavorito, onCerrar, onActualizarMascota }) {
  const [fotoActiva, setFotoActiva] = useState("");
  const [modalAdopcionAbierto, setModalAdopcionAbierto] = useState(false);

  const { usuario, token, esAdmin } = useAuth();
  const navigate = useNavigate();

  const todasLasFotos = useMemo(() => {
    if (!mascota) return [];
    const lista = [mascota.foto, ...(Array.isArray(mascota.fotos) ? mascota.fotos : [])]
      .filter((f) => typeof f === "string" && f.trim().length > 0);
    return [...new Set(lista)];
  }, [mascota]);

  const idMascota = mascota?.id;
  const fotoPrincipalMascota = mascota?.foto || "";

  useEffect(() => {
    if (idMascota) {
      setFotoActiva(fotoPrincipalMascota);
    }
  }, [idMascota, fotoPrincipalMascota]);

  useEffect(() => {
    if (!mascota) return undefined;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, [mascota]);

  if (!mascota) return null;

  const IconoTipo = ICONOS_TIPO[mascota.tipo] || PawPrint;
  const estaDisponible = mascota.disponible !== false;
  const fotoPrincipalActual = fotoActiva || todasLasFotos[0] || "";
  const simboloSexo = mascota.sexo === "Hembra" ? "♀" : "♂";
  const tituloPorQue = mascota.sexo === "Hembra" ? "¿Por qué adoptarla?" : "¿Por qué adoptarlo?";

  const manejarSolicitarAdopcion = () => {
    if (!estaDisponible) return;
    if (!token || !usuario) {
      navigate("/login");
      return;
    }
    setModalAdopcionAbierto(true);
  };

  return (
    <>
      <div className="modal-mascota-overlay" onClick={onCerrar}>
        <div className="modal-mascota-tarjeta" onClick={(e) => e.stopPropagation()}>
          {/* Botón cerrar circular arriba a la derecha */}
          <button
            type="button"
            className="modal-mascota-cerrar"
            onClick={onCerrar}
            aria-label="Cerrar detalle"
          >
            <X size={22} strokeWidth={2.4} />
          </button>

          <div className="modal-mascota-interno">
            <div className="modal-mascota-grid">
              {/* COLUMNA IZQUIERDA: Galería de fotos */}
              <div className="modal-mascota-galeria">
                <div className="modal-foto-grande-wrapper">
                  {/* Copia difuminada de fondo para rellenar el espacio sin recortar la foto */}
                  <img
                    src={fotoPrincipalActual}
                    alt=""
                    aria-hidden="true"
                    className="modal-foto-fondo"
                    referrerPolicy="no-referrer"
                  />
                  <img
                    src={fotoPrincipalActual}
                    alt={mascota.nombre}
                    className="modal-foto-grande"
                    referrerPolicy="no-referrer"
                  />

                  {estaDisponible ? (
                    <span className="modal-badge-estado modal-badge-disponible">
                      <PawPrint size={15} fill="#ffffff" color="#ffffff" />
                      <span>Disponible</span>
                    </span>
                  ) : (
                    <span className="modal-badge-estado modal-badge-adoptada">
                      Adoptada
                    </span>
                  )}

                  {onToggleFavorito && (
                    <button
                      type="button"
                      className="modal-btn-favorito-foto"
                      onClick={() => onToggleFavorito(String(mascota.id))}
                      aria-label="Marcar favorito"
                    >
                      <Heart
                        size={28}
                        color="#ffffff"
                        fill={favorito ? "#ffffff" : "none"}
                        strokeWidth={2.4}
                      />
                    </button>
                  )}
                </div>

                {todasLasFotos.length > 1 && (
                  <div className="modal-miniaturas">
                    {todasLasFotos.map((rutaFoto, indice) => {
                      const esActiva = rutaFoto === fotoPrincipalActual;
                      return (
                        <button
                          key={`${rutaFoto}-${indice}`}
                          type="button"
                          className={`modal-miniatura-btn ${esActiva ? "activa" : ""}`}
                          onClick={() => setFotoActiva(rutaFoto)}
                          aria-label={`Ver foto ${indice + 1} de ${mascota.nombre}`}
                        >
                          <img
                            src={rutaFoto}
                            alt={`${mascota.nombre} miniatura ${indice + 1}`}
                            className="modal-miniatura-img"
                            referrerPolicy="no-referrer"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* COLUMNA DERECHA: Información y acciones */}
              <div className="modal-mascota-info">
                {/* Encabezado con huella verde grande, nombre y rayitas */}
                <div className="modal-info-cabecera">
                  <PawPrint size={48} fill="#4CAF1A" color="#4CAF1A" className="modal-paw-titulo" />
                  <h2 className="modal-nombre">{mascota.nombre}</h2>
                  <svg
                    className="modal-rayas-titulo"
                    viewBox="0 0 36 32"
                    fill="none"
                    width="34"
                    height="30"
                    aria-hidden="true"
                  >
                    <path d="M 4,14 L 18,4" stroke="#3E7B2E" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M 4,21 L 28,16" stroke="#3E7B2E" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M 4,28 L 26,28" stroke="#3E7B2E" strokeWidth="3.2" strokeLinecap="round" />
                  </svg>
                </div>

                {/* 4 chips grises claros */}
                <div className="modal-chips-meta">
                  <span className="modal-chip-meta">
                    <IconoTipo size={18} color="#1B2A4A" />
                    <span>{mascota.tipo === "Otro" && mascota.tipoOtro ? mascota.tipoOtro : mascota.tipo}</span>
                  </span>
                  <span className="modal-chip-meta">
                    <Calendar size={18} color="#1B2A4A" />
                    <span>{mascota.edadTexto}</span>
                  </span>
                  <span className="modal-chip-meta">
                    <span className="modal-simbolo-sexo">{simboloSexo}</span>
                    <span>{mascota.sexo}</span>
                  </span>
                  <span className="modal-chip-meta">
                    <Ruler size={18} color="#1B2A4A" />
                    <span>{mascota.tamano}</span>
                  </span>
                </div>

                {/* Descripción */}
                <div className="modal-seccion">
                  <h3 className="modal-seccion-titulo">
                    <PawPrint size={20} fill="#1B2A4A" color="#1B2A4A" />
                    <span>Descripción</span>
                  </h3>
                  <p className="modal-descripcion-texto">{mascota.descripcion}</p>
                </div>

                {/* Características */}
                {mascota.caracteristicas && mascota.caracteristicas.length > 0 && (
                  <div className="modal-seccion">
                    <h3 className="modal-seccion-titulo">
                      <Star size={20} color="#1B2A4A" strokeWidth={2.2} />
                      <span>Características</span>
                    </h3>
                    <div className="modal-chips-caracteristicas">
                      {mascota.caracteristicas.map((carac) => {
                        const IconoCarac = obtenerIconoCaracteristica(carac);
                        return (
                          <span key={carac} className="modal-chip-caracteristica">
                            <IconoCarac size={16} color="#1B2A4A" />
                            <span>{carac}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ¿Por qué adoptarlo/adoptarla? + decoraciones derecha */}
                <div className="modal-seccion modal-seccion-porque">
                  <div className="modal-porque-texto-col">
                    <h3 className="modal-seccion-titulo">
                      <Heart size={20} fill="#1B2A4A" color="#1B2A4A" />
                      <span>{tituloPorQue}</span>
                    </h3>
                    <p className="modal-porque-desc">
                      Porque merece una familia que le brinde amor, cuidado y un hogar seguro para toda la vida.
                    </p>
                  </div>

                  <div className="modal-porque-decor" aria-hidden="true">
                    <svg viewBox="0 0 64 56" fill="none" width="58" height="50" className="modal-corazon-doodle">
                      <path
                        d="M 10,46 C 22,42 30,36 34,30 C 20,24 14,16 16,9 C 18,3 26,2 32,9 C 38,2 46,3 48,9 C 50,16 44,24 34,30 C 42,35 50,36 58,35"
                        stroke="#2E7D1A"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <PawPrint size={28} fill="#CBE8BA" color="#CBE8BA" className="modal-paw-decor" />
                  </div>
                </div>

                {/* Botones de acción */}
                <div className="modal-acciones">
                  {estaDisponible ? (
                    !esAdmin && (
                      <button
                        type="button"
                        className="modal-btn-adoptar"
                        onClick={manejarSolicitarAdopcion}
                      >
                        <Send size={18} />
                        <span>Adoptar</span>
                      </button>
                    )
                  ) : (
                    <button
                      type="button"
                      className="modal-btn-adoptada-bloqueada"
                      disabled
                    >
                      <CheckCircle size={18} />
                      <span>Adoptada ♡</span>
                    </button>
                  )}

                  {onToggleFavorito && (
                    <button
                      type="button"
                      className={`modal-btn-guardar-favorito ${favorito ? "activo" : ""}`}
                      onClick={() => onToggleFavorito(String(mascota.id))}
                    >
                      <Bookmark
                        size={18}
                        fill={favorito ? "#1B2A4A" : "none"}
                        color="#1B2A4A"
                      />
                      <span>{favorito ? "En tus favoritos" : "Guardar en favoritos"}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Ondas verdes muy claras en el borde inferior */}
            <div className="modal-ondas-inferiores" aria-hidden="true">
              <svg viewBox="0 0 1100 90" preserveAspectRatio="none" className="modal-ondas-svg">
                <path
                  d="M 0,40 C 180,20 340,75 560,62 C 780,48 940,18 1100,45 L 1100,90 L 0,90 Z"
                  fill="#EDF7E6"
                />
                <path
                  d="M 0,62 C 220,82 420,42 680,68 C 880,86 1000,42 1100,56 L 1100,90 L 0,90 Z"
                  fill="#DDF0D0"
                  opacity="0.7"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {modalAdopcionAbierto && (
        <SolicitudAdopcion
          mascota={mascota}
          alCerrar={() => setModalAdopcionAbierto(false)}
          alEnviarExitoso={() => {
            setModalAdopcionAbierto(false);
            if (onActualizarMascota) onActualizarMascota();
          }}
        />
      )}
    </>
  );
}

export default ModalMascota;
