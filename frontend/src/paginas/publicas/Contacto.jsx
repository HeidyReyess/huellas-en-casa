import React, { useState } from "react";
import {
  Mail, Send, User, Phone, List, Pencil, MapPin, Clock,
  CalendarDays, ShieldCheck, Heart, PawPrint,
} from "lucide-react";
import ContactoHero from "../../componentes/ContactoHero";
import { llamarApi } from "../../componentes/api";
import "../../css/Contacto.css";

function Contacto() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    asunto: "",
    mensaje: "",
  });
  const [enviado, setEnviado] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Envía el mensaje al backend (POST /api/mensajes) y queda guardado en MongoDB
  const handleSubmit = async () => {
    setError("");
    setEnviado("");
    if (!form.nombre.trim() || !form.correo.trim() || !form.mensaje.trim()) {
      setError("Completa tu nombre, correo y mensaje.");
      return;
    }
    try {
      setEnviando(true);
      const res = await llamarApi("/mensajes", "POST", form);
      setEnviado(res.mensaje || "¡Mensaje enviado!");
      setForm({ nombre: "", correo: "", telefono: "", asunto: "", mensaje: "" });
      setTimeout(() => setEnviado(""), 5000);
    } catch (err) {
      setError(err.message || "No se pudo enviar el mensaje.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="contacto-pagina">
      <ContactoHero />

      <div className="contacto-body-container">
        <section className="contacto-main-grid">

          {/* ── Formulario ─────────────────────────────── */}
          <div className="contacto-form-bloque">
            <div className="contacto-form-header">
              <span className="contacto-form-icono">
                <Mail size={42} color="#ffffff" strokeWidth={2.2} />
              </span>
              <div>
                <h2 className="contacto-seccion-titulo">Envíanos un mensaje</h2>
                <p className="contacto-seccion-desc">
                  Completa el formulario y te responderemos lo antes posible.
                </p>
              </div>
            </div>

            {enviado && (
              <div className="contacto-exito">
                {enviado} Gracias por ser parte de nuestra familia 🐾
              </div>
            )}
            {error && <div className="contacto-error">{error}</div>}

            <div className="contacto-form">
              <div className="contacto-form-fila">
                <div className="contacto-input-wrapper">
                  <User size={22} className="contacto-input-icono" />
                  <input
                    type="text"
                    name="nombre"
                    placeholder="Nombre completo"
                    value={form.nombre}
                    onChange={handleChange}
                  />
                </div>
                <div className="contacto-input-wrapper">
                  <Mail size={22} className="contacto-input-icono" />
                  <input
                    type="email"
                    name="correo"
                    placeholder="Correo electrónico"
                    value={form.correo}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="contacto-input-wrapper">
                <Phone size={22} className="contacto-input-icono" />
                <input
                  type="tel"
                  name="telefono"
                  placeholder="Número de teléfono (opcional)"
                  value={form.telefono}
                  onChange={handleChange}
                />
              </div>

              <div className="contacto-input-wrapper">
                <List size={22} className="contacto-input-icono" />
                <select name="asunto" value={form.asunto} onChange={handleChange}>
                  <option value="" disabled>Asunto</option>
                  <option value="adopcion">Proceso de adopción</option>
                  <option value="info">Información general</option>
                  <option value="voluntariado">Voluntariado</option>
                  <option value="donacion">Donación</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div className="contacto-input-wrapper contacto-input-wrapper--textarea">
                <Pencil size={22} className="contacto-input-icono contacto-input-icono--top" />
                <textarea
                  name="mensaje"
                  placeholder="Escribe tu mensaje..."
                  rows={3}
                  value={form.mensaje}
                  onChange={handleChange}
                />
              </div>

              <div className="contacto-form-footer">
                <button
                  type="button"
                  className="contacto-btn-enviar"
                  onClick={handleSubmit}
                  disabled={enviando}
                >
                  <Send size={26} /> {enviando ? "Enviando..." : "Enviar mensaje"}
                </button>

                <div className="contacto-gracias">
                  <ShieldCheck size={34} color="#2E9B1E" strokeWidth={2.2} />
                  <span>¡Gracias por ser parte de nuestra familia!</span>
                  <Heart size={20} color="#2E9B1E" strokeWidth={2.6} />
                </div>
              </div>
            </div>
          </div>

          {/* ── Columna derecha: mapa y horarios ───────── */}
          <div className="contacto-lateral">
            <div className="contacto-mapa-bloque" id="mapa">
              <div className="contacto-card-titulo">
                <MapPin size={30} color="#ffffff" fill="#2E9B1E" strokeWidth={1.5} />
                <h2>Nuestra ubicación</h2>
              </div>
              <div className="contacto-mapa-container">
                <iframe
                  title="Huellas en Casa - Neiva"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63747.8!2d-75.2819!3d2.9273!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3b755a7b3f0001%3A0x0!2sNeiva%2C+Huila!5e0!3m2!1ses!2sco!4v1700000000000"
                  width="100%"
                  height="170"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="contacto-mapa-etiqueta">
                <MapPin size={30} color="#ffffff" fill="#2E9B1E" strokeWidth={1.5} />
                <div className="etiqueta-texto">
                  <strong>Centro de Adopción Huellas en Casa</strong>
                  <span>Neiva - Huila, Colombia</span>
                </div>
              </div>
            </div>

            <div className="contacto-horarios-bloque">
              <div className="contacto-card-titulo">
                <Clock size={30} color="#2E9B1E" strokeWidth={2.4} />
                <h2>Horarios de atención</h2>
              </div>

              <div className="contacto-horario-contenido">
                <div className="horario-lista">
                  <div className="horario-item">
                    <span className="horario-icono"><CalendarDays size={20} color="#3B82C4" /></span>
                    <div className="horario-textos">
                      <strong>Lunes a Sábado</strong>
                      <span>8:00 a.m. – 6:00 p.m.</span>
                    </div>
                  </div>
                  <div className="horario-item">
                    <span className="horario-icono"><CalendarDays size={20} color="#3B82C4" /></span>
                    <div className="horario-textos">
                      <strong>Domingos y festivos</strong>
                      <span>9:00 a.m. – 4:00 p.m.</span>
                    </div>
                  </div>
                </div>

                <div className="horario-esperamos">
                  <span className="horario-esperamos-texto">¡Te esperamos!</span>
                  <svg className="horario-esperamos-trazo" viewBox="0 0 140 20" fill="none" aria-hidden="true">
                    <path d="M 4,16 C 40,8 90,4 136,6" stroke="#2E9B1E" strokeWidth="3.5" strokeLinecap="round" />
                  </svg>
                  <PawPrint size={44} fill="#2E9B1E" color="#2E9B1E" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Olas verdes de abajo */}
      <svg className="contacto-olas" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,40 C240,0 480,10 720,40 C960,70 1200,60 1440,20 L1440,110 L0,110 Z" fill="#CDEBB4" />
        <path d="M0,60 C300,30 560,40 820,65 C1060,88 1260,70 1440,50 L1440,110 L0,110 Z" fill="#7ED321" />
        <path d="M0,85 C320,62 620,70 900,88 C1120,100 1300,92 1440,80 L1440,110 L0,110 Z" fill="#4CAF1A" />
      </svg>
    </div>
  );
}

export default Contacto;
