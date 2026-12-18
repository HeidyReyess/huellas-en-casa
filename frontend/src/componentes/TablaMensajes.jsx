import React, { useState } from "react";
import { Mail, Phone, CalendarDays, Trash2, Check, Reply, Inbox } from "lucide-react";
import { llamarApi } from "./api";
import "../css/TablaMensajes.css";

const ASUNTOS = {
  adopcion: "Proceso de adopción",
  info: "Información general",
  voluntariado: "Voluntariado",
  donacion: "Donación",
  otro: "Otro",
};

// Lista de mensajes que llegaron desde el formulario de Contacto (solo admin)
function TablaMensajes({ mensajes, alActualizar }) {
  const [procesandoId, setProcesandoId] = useState(null);
  const [error, setError] = useState("");

  const cambiarLeido = async (msg) => {
    setError("");
    try {
      setProcesandoId(msg.id);
      await llamarApi(`/mensajes/${msg.id}`, "PUT", { leido: !msg.leido });
      if (alActualizar) alActualizar();
    } catch (err) {
      setError(err.message);
    } finally {
      setProcesandoId(null);
    }
  };

  const eliminar = async (msg) => {
    if (!window.confirm(`¿Eliminar el mensaje de ${msg.nombre}?`)) return;
    setError("");
    try {
      setProcesandoId(msg.id);
      await llamarApi(`/mensajes/${msg.id}`, "DELETE");
      if (alActualizar) alActualizar();
    } catch (err) {
      setError(err.message);
    } finally {
      setProcesandoId(null);
    }
  };

  if (!mensajes || mensajes.length === 0) {
    return (
      <div className="tm-vacio">
        <Inbox size={40} color="#9FD27A" />
        <p>Todavía no han llegado mensajes desde la página Contacto.</p>
      </div>
    );
  }

  return (
    <div className="tm-contenedor">
      {error && <div className="tm-error">{error}</div>}

      {mensajes.map((msg) => (
        <div key={msg.id} className={`tm-tarjeta ${msg.leido ? "leido" : "nuevo"}`}>
          <div className="tm-header">
            <div className="tm-avatar">{msg.nombre?.charAt(0).toUpperCase()}</div>
            <div className="tm-remitente">
              <h4>
                {msg.nombre}
                {!msg.leido && <span className="tm-etiqueta-nuevo">Nuevo</span>}
              </h4>
              <div className="tm-datos">
                <span><Mail size={15} /> {msg.correo}</span>
                {msg.telefono && <span><Phone size={15} /> {msg.telefono}</span>}
                <span><CalendarDays size={15} /> {new Date(msg.createdAt).toLocaleString()}</span>
              </div>
            </div>
            {msg.asunto && <span className="tm-asunto">{ASUNTOS[msg.asunto] || msg.asunto}</span>}
          </div>

          <p className="tm-texto">{msg.mensaje}</p>

          <div className="tm-acciones">
            <a className="tm-btn tm-btn-responder" href={`mailto:${msg.correo}?subject=Huellas en Casa - Respuesta a tu mensaje`}>
              <Reply size={16} /> Responder
            </a>
            <button
              type="button"
              className="tm-btn tm-btn-leido"
              onClick={() => cambiarLeido(msg)}
              disabled={procesandoId === msg.id}
            >
              <Check size={16} /> {msg.leido ? "Marcar como nuevo" : "Marcar como leído"}
            </button>
            <button
              type="button"
              className="tm-btn-eliminar"
              onClick={() => eliminar(msg)}
              disabled={procesandoId === msg.id}
              aria-label={`Eliminar mensaje de ${msg.nombre}`}
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TablaMensajes;
