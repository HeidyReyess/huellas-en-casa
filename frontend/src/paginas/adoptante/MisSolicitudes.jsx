import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { PawPrint, Clock, CheckCircle, XCircle, CalendarDays, ClipboardList, RefreshCw, Users } from "lucide-react";
import { llamarApi } from "../../componentes/api";
import "../../css/MisSolicitudes.css";

// Texto que ve el adoptante según el estado de su solicitud
const ESTADOS = {
  pendiente: {
    texto: "Pendiente",
    icono: Clock,
    explicacion: "Estamos revisando tu solicitud. Te contactaremos pronto.",
  },
  entrevista: {
    texto: "En entrevista",
    icono: Users,
    explicacion: "¡Vas muy bien! El siguiente paso es una entrevista o una visita a tu hogar.",
  },
  aprobada: {
    texto: "Aprobada",
    icono: CheckCircle,
    explicacion: "¡Felicidades! Tu solicitud fue aprobada. Te contactaremos para coordinar la entrega.",
  },
  rechazada: {
    texto: "Rechazada",
    icono: XCircle,
    explicacion: "Esta vez no fue posible. ¡Hay muchos amigos más esperando por ti!",
  },
};

const TEXTO_CITA = { entrevista: "💬 Entrevista", visita: "🏠 Visita a tu hogar" };

// Fecha y hora legibles: "sábado, 20 de diciembre de 2026, 3:00 p. m."
const formatoFecha = (fecha) =>
  new Date(fecha).toLocaleString("es-CO", { dateStyle: "full", timeStyle: "short" });

function MisSolicitudes() {
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargar = useCallback(async () => {
    try {
      setCargando(true);
      setError("");
      const data = await llamarApi("/solicitudes/mias");
      setSolicitudes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "No se pudieron cargar tus solicitudes.");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  return (
    <div className="ms-pagina">
      <div className="ms-contenedor">
        {/* Encabezado */}
        <div className="ms-encabezado">
          <span className="ms-encabezado-icono">
            <ClipboardList size={40} color="#ffffff" />
          </span>
          <div>
            <h1 className="ms-titulo">
              Mis solicitudes <PawPrint size={32} fill="#1B2A4A" color="#1B2A4A" />
            </h1>
            <p className="ms-subtitulo">Aquí puedes ver en qué va cada solicitud de adopción que enviaste.</p>
          </div>
          <button type="button" className="ms-btn-actualizar" onClick={cargar} disabled={cargando}>
            <RefreshCw size={18} />
            <span>Actualizar</span>
          </button>
        </div>

        {cargando && <div className="ms-estado">Cargando tus solicitudes... 🐾</div>}

        {error && !cargando && <div className="ms-estado ms-estado--error">{error}</div>}

        {!cargando && !error && solicitudes.length === 0 && (
          <div className="ms-estado">
            <PawPrint size={44} fill="#CFE5C0" color="#CFE5C0" />
            <p>Aún no has enviado solicitudes de adopción.</p>
            <Link to="/mascotas" className="ms-btn-ver-mascotas">
              Ver mascotas
            </Link>
          </div>
        )}

        {!cargando && !error && solicitudes.length > 0 && (
          <div className="ms-lista">
            {solicitudes.map((sol) => {
              const estado = ESTADOS[sol.estado] || ESTADOS.pendiente;
              const IconoEstado = estado.icono;
              const tipo =
                (sol.mascota?.tipo === "Otro" && sol.mascota?.tipoOtro) || sol.mascota?.tipo || "";

              return (
                <div key={sol.id} className={`ms-tarjeta ms-tarjeta--${sol.estado}`}>
                  <div className="ms-foto">
                    {sol.mascota?.foto ? (
                      <img src={sol.mascota.foto} alt={sol.mascota?.nombre} />
                    ) : (
                      <PawPrint size={44} fill="#CFE5C0" color="#CFE5C0" />
                    )}
                  </div>

                  <div className="ms-info">
                    <div className="ms-info-fila">
                      <h3 className="ms-nombre">
                        <PawPrint size={22} fill="#1B2A4A" color="#1B2A4A" />
                        {sol.mascota?.nombre || "Mascota"}
                      </h3>
                      <span className={`ms-badge ms-badge--${sol.estado}`}>
                        <IconoEstado size={18} />
                        {estado.texto}
                      </span>
                    </div>

                    {tipo && (
                      <span className="ms-tipo">
                        {tipo} · {sol.mascota?.raza}
                      </span>
                    )}

                    <p className="ms-explicacion">{estado.explicacion}</p>

                    {/* Cita agendada por el administrador */}
                    {sol.estado === "entrevista" && sol.cita?.fecha && (
                      <div className="ms-cita">
                        <strong>{TEXTO_CITA[sol.cita.tipo] || "Cita"}</strong>
                        <span>📅 {formatoFecha(sol.cita.fecha)}</span>
                        <span>📍 {sol.cita.lugar}</span>
                        {sol.cita.nota && <span>📝 {sol.cita.nota}</span>}
                      </div>
                    )}

                    {/* Motivo del rechazo escrito por el administrador */}
                    {sol.estado === "rechazada" && sol.motivoRechazo && (
                      <p className="ms-motivo-rechazo">
                        <strong>Motivo:</strong> {sol.motivoRechazo}
                      </p>
                    )}

                    {sol.createdAt && (
                      <span className="ms-fecha">
                        <CalendarDays size={16} /> Enviada el {new Date(sol.createdAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default MisSolicitudes;
