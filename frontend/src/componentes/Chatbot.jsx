import React, { useState, useEffect, useRef } from "react";
import { X, Send } from "lucide-react";
import { responderBot, PREGUNTAS_RAPIDAS } from "./datos";
import { useAuth } from "../contexto/AuthContext";
import { llamarApi } from "./api";
import "../css/Chatbot.css";

// Dibujo del robot (se usa en la burbuja y en el encabezado del chat)
const ROBOT = (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <line x1="32" y1="7" x2="32" y2="15" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <circle cx="32" cy="6" r="3.5" fill="#4FD1FF" />
    <rect x="5" y="25" width="9" height="18" rx="4.5" fill="#1E88E5" />
    <rect x="50" y="25" width="9" height="18" rx="4.5" fill="#1E88E5" />
    <rect x="11" y="14" width="42" height="38" rx="15" fill="#ffffff" />
    <rect x="16" y="22" width="32" height="21" rx="10" fill="#1B2A4A" />
    <circle cx="25.5" cy="31" r="3.8" fill="#4FD1FF" />
    <circle cx="38.5" cy="31" r="3.8" fill="#4FD1FF" />
    <path d="M27 37 Q32 41 37 37" stroke="#4FD1FF" strokeWidth="2.2" fill="none" strokeLinecap="round" />
  </svg>
);

// Eventos usados en este componente: onClick (abrir/cerrar, preguntas rápidas,
// botón enviar) y onChange (escribir en el input).
function Chatbot() {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState([
    { de: "bot", texto: "¡Hola! Soy Huellitas 🐾, tu asistente de adopción. ¿En qué puedo orientarte?" }
  ]);
  const [texto, setTexto] = useState("");
  const [escribiendo, setEscribiendo] = useState(false);
  const { esAdmin } = useAuth();
  const zonaMensajes = useRef(null);

  // Bajar siempre al último mensaje
  useEffect(() => {
    if (zonaMensajes.current) {
      zonaMensajes.current.scrollTop = zonaMensajes.current.scrollHeight;
    }
  }, [mensajes, abierto, escribiendo]);

  // Envía la pregunta a la IA (backend). Si la IA no responde,
  // usa las respuestas fijas de datos.js como respaldo.
  const enviar = async (contenido) => {
    if (!contenido.trim() || escribiendo) return;
    const conversacion = [...mensajes, { de: "user", texto: contenido }];
    setMensajes(conversacion);
    setTexto("");
    setEscribiendo(true);

    let respuesta;
    try {
      const data = await llamarApi("/chat", "POST", {
        mensajes: conversacion.map((m) => ({
          rol: m.de === "bot" ? "assistant" : "user",
          texto: m.texto
        }))
      });
      respuesta = data.respuesta;
    } catch (error) {
      respuesta = responderBot(contenido);
    }

    setMensajes((m) => [...m, { de: "bot", texto: respuesta }]);
    setEscribiendo(false);
  };

  // El chatbot es para visitantes y adoptantes: el admin no lo necesita
  if (esAdmin) return null;

  return (
    <>
      {abierto && (
        <div className="chat-panel">
          {/* Encabezado */}
          <div className="chat-encabezado">
            <span className="chat-avatar">{ROBOT}</span>
            <div className="chat-marca">
              <strong>Huellitas</strong>
              <span className="chat-estado">
                <span className="chat-punto" /> En línea
              </span>
            </div>
            <button
              type="button"
              onClick={() => setAbierto(false)}
              aria-label="Cerrar chat"
              className="chat-boton-cerrar"
            >
              <X size={20} />
            </button>
          </div>

          {/* Conversación */}
          <div className="chat-mensajes" ref={zonaMensajes}>
            {mensajes.map((m, i) => (
              <div key={i} className={m.de === "bot" ? "burbuja burbuja-bot" : "burbuja burbuja-user"}>
                {m.texto}
              </div>
            ))}
            {escribiendo && (
              <div className="burbuja burbuja-bot">Huellitas está escribiendo...</div>
            )}
          </div>

          {/* Preguntas rápidas en una fila deslizable */}
          <div className="chat-preguntas">
            {PREGUNTAS_RAPIDAS.map((pregunta) => (
              <button
                type="button"
                key={pregunta}
                onClick={() => enviar(pregunta)}
                disabled={escribiendo}
                className="chip-pregunta"
              >
                {pregunta}
              </button>
            ))}
          </div>

          {/* Escribir */}
          <div className="chat-entrada">
            <input
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Escribe tu pregunta..."
              className="chat-input"
            />
            <button
              type="button"
              onClick={() => enviar(texto)}
              disabled={escribiendo}
              aria-label="Enviar"
              className="chat-boton-enviar"
            >
              <Send size={18} color="#ffffff" />
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setAbierto((a) => !a)}
        aria-label="Abrir chat de orientación"
        className="chat-burbuja"
      >
        {!abierto && (
          <svg className="chat-rayos" viewBox="0 0 40 16" width="40" height="16" aria-hidden="true">
            <line x1="8" y1="14" x2="4" y2="4" />
            <line x1="20" y1="13" x2="20" y2="2" />
            <line x1="32" y1="14" x2="36" y2="4" />
          </svg>
        )}
        {abierto ? <X size={26} /> : <span className="chat-robot">{ROBOT}</span>}
      </button>
    </>
  );
}

export default Chatbot;
