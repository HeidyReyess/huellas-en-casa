import React from "react";
import { Link } from "react-router-dom";
import { PawPrint, Heart } from "lucide-react";
import Header from "../../componentes/Header";
import PasoAdopcion from "../../componentes/PasoAdopcion";
import imgBuscar from "../../img/general/buscar.png";
import imgConoce from "../../img/general/conoce.png";
import imgAdopta from "../../img/general/adopta.png";
import "../../css/Inicio.css";

function Inicio() {
  return (
    <div className="pagina-inicio">
      {/* Sección Hero */}
      <Header />

      {/* Sección ¿Cómo funciona? */}
      <section className="comofunciona-seccion">
        {/* Huellas lilas grandes (#C9CCE8) a los lados de las tarjetas */}
        <PawPrint size={46} fill="#C9CCE8" color="#C9CCE8" className="inicio-paw-lila paw-lila-izq-1" />
        <PawPrint size={34} fill="#C9CCE8" color="#C9CCE8" className="inicio-paw-lila paw-lila-izq-2" />
        <PawPrint size={46} fill="#C9CCE8" color="#C9CCE8" className="inicio-paw-lila paw-lila-der-1" />
        <PawPrint size={34} fill="#C9CCE8" color="#C9CCE8" className="inicio-paw-lila paw-lila-der-2" />

        <div className="comofunciona-container">
          {/* Encabezado con 3 rayitas cortas verdes en abanico a cada lado */}
          <div className="comofunciona-header">
            <div className="comofunciona-titulo-fila">
              <svg className="comofunciona-rayas-svg comofunciona-rayas-izq" viewBox="0 0 44 40" fill="none" width="44" height="40">
                <path d="M 38,24 L 14,8" stroke="#3E7B2E" strokeWidth="3.6" strokeLinecap="round" />
                <path d="M 40,20 L 8,20" stroke="#3E7B2E" strokeWidth="3.6" strokeLinecap="round" />
                <path d="M 38,26 L 14,32" stroke="#3E7B2E" strokeWidth="3.6" strokeLinecap="round" />
              </svg>

              <h2 className="comofunciona-titulo">¿Cómo funciona?</h2>

              <svg className="comofunciona-rayas-svg comofunciona-rayas-der" viewBox="0 0 44 40" fill="none" width="44" height="40">
                <path d="M 6,24 L 30,8" stroke="#3E7B2E" strokeWidth="3.6" strokeLinecap="round" />
                <path d="M 4,20 L 36,20" stroke="#3E7B2E" strokeWidth="3.6" strokeLinecap="round" />
                <path d="M 6,26 L 30,32" stroke="#3E7B2E" strokeWidth="3.6" strokeLinecap="round" />
              </svg>
            </div>

            <p className="comofunciona-subtitulo">
              Es muy fácil, y juntos podemos cambiar una vida.
            </p>
          </div>

          {/* Grid de 3 tarjetas */}
          <div className="pasos-grid">
            <PasoAdopcion
              numero="1"
              colorNumero="verde"
              imagen={imgBuscar}
              alt="Busca tu mascota"
              titulo="Busca"
              texto="Encuentra la mascota ideal usando el buscador y los filtros según tus preferencias."
            />

            <PasoAdopcion
              numero="2"
              colorNumero="morado"
              imagen={imgConoce}
              alt="Conoce a la mascota"
              titulo="Conoce"
              texto="Revisa la información de cada mascota: su edad, raza, personalidad y mucho más."
            />

            <PasoAdopcion
              numero="3"
              colorNumero="verde"
              imagen={imgAdopta}
              alt="Adopta y cambia una vida"
              titulo="Adopta"
              texto="Dale una oportunidad y cambia una vida. ¡La felicidad también se adopta!"
            />
          </div>
        </div>

        {/* Zona del botón "Adopta, es amor" y decoraciones */}
        <div className="comofunciona-cta-area">
          <div className="comofunciona-cta-wrapper">
            {/* Huella gris clara a la izquierda del botón */}
            <PawPrint size={44} fill="#D3D8E2" color="#D3D8E2" className="cta-paw-gris-izq" />

            {/* Huella verde clara (#B5DE96) arriba a la derecha */}
            <PawPrint size={42} fill="#B5DE96" color="#B5DE96" className="cta-paw-verde-der" />

            {/* Fila del botón con rayitas verdes (#5FC21E) a los lados */}
            <div className="cta-boton-fila">
              <svg className="cta-rayas-btn cta-rayas-izq" viewBox="0 0 40 40" fill="none" width="38" height="38">
                <path d="M 32,18 L 10,6" stroke="#5FC21E" strokeWidth="3.8" strokeLinecap="round" />
                <path d="M 34,24 L 8,24" stroke="#5FC21E" strokeWidth="3.8" strokeLinecap="round" />
                <path d="M 32,30 L 12,38" stroke="#5FC21E" strokeWidth="3.8" strokeLinecap="round" />
              </svg>

              <Link to="/mascotas" className="btn-adopta-amor">
                <PawPrint size={32} fill="#ffffff" color="#ffffff" className="btn-adopta-paw" />
                <span>Adopta, es amor</span>
                <Heart size={32} color="#ffffff" strokeWidth={2.4} className="btn-adopta-heart" />
              </Link>

              <svg className="cta-rayas-btn cta-rayas-der" viewBox="0 0 40 40" fill="none" width="38" height="38">
                <path d="M 8,18 L 30,6" stroke="#5FC21E" strokeWidth="3.8" strokeLinecap="round" />
                <path d="M 6,24 L 32,24" stroke="#5FC21E" strokeWidth="3.8" strokeLinecap="round" />
                <path d="M 8,30 L 28,38" stroke="#5FC21E" strokeWidth="3.8" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Corazón verde de trazo a la izquierda: entra desde el borde y sigue hacia la derecha sobre la onda */}
          <div className="cta-doodle-corazon-wrapper">
            <svg viewBox="0 0 380 160" fill="none" className="cta-doodle-corazon-svg">
              {/* Entra desde la izquierda, sube a la punta del corazón, lo dibuja y sigue hacia la derecha */}
              <path
                d="M 0,118 C 40,120 90,114 120,100 C 98,86 84,72 86,56 C 88,40 108,36 120,54 C 132,36 152,40 154,56 C 156,72 142,86 120,100 C 160,116 240,120 300,120 C 330,120 356,121 380,122"
                stroke="#2E7D1A"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Capas de ondas con SVG inline: verde claro (#E3F2D6), verde medio (#8BD446) y verde intenso (#4CAF1A a #2E8B0E) */}
          <div className="inicio-ondas-seccion">
            <svg
              viewBox="0 0 1440 240"
              preserveAspectRatio="none"
              className="inicio-ondas-multicapa-svg"
              fill="none"
            >
              <defs>
                <linearGradient id="ondaIntensaGrad" x1="0%" y1="0%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#4CAF1A" />
                  <stop offset="100%" stopColor="#2E8B0E" />
                </linearGradient>
              </defs>

              {/* Capa 1 (atrás): verde muy claro #E3F2D6 */}
              <path
                d="M 0,95 C 320,95 540,120 720,125 C 940,130 1180,80 1440,45 L 1440,240 L 0,240 Z"
                fill="#E3F2D6"
              />

              {/* Capa 2 (medio): verde medio #8BD446 */}
              <path
                d="M 0,120 C 300,120 520,140 720,145 C 960,150 1180,100 1440,65 L 1440,240 L 0,240 Z"
                fill="#8BD446"
              />

              {/* Capa 3 (adelante): verde intenso #4CAF1A a #2E8B0E */}
              <path
                d="M 0,150 C 280,150 500,170 720,172 C 980,175 1180,125 1440,90 L 1440,240 L 0,240 Z"
                fill="url(#ondaIntensaGrad)"
              />
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Inicio;
