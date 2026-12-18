import React from "react";
import { PawPrint } from "lucide-react";
import perroGato from "../img/general/gato_perro.png";
import "../css/ContactoHero.css";

function ContactoHero() {
  return (
    <section className="contacto-hero">
      {/* Huellas verdes claras de fondo */}
      <PawPrint size={46} fill="#D6EBC8" color="#D6EBC8" className="ch-huella ch-huella-1" />
      <PawPrint size={40} fill="#D6EBC8" color="#D6EBC8" className="ch-huella ch-huella-2" />
      <PawPrint size={56} fill="#D6EBC8" color="#D6EBC8" className="ch-huella ch-huella-3" />
      <PawPrint size={48} fill="#D6EBC8" color="#D6EBC8" className="ch-huella ch-huella-4" />

      {/* Texto de la izquierda */}
      <div className="ch-contenido">
        <div className="ch-subtag">
          <PawPrint size={28} fill="#2E9B1E" color="#2E9B1E" />
          <span>Contáctanos</span>
          <span className="ch-subtag-linea" />
        </div>

        <h1 className="ch-titulo">Envíanos un mensaje</h1>

        <p className="ch-texto">Completa el formulario y te responderemos lo antes posible.</p>

        <div className="ch-trazo-fila">
          <svg className="ch-trazo" viewBox="0 0 400 30" fill="none" aria-hidden="true">
            <path d="M 6,26 C 120,8 280,4 394,20" stroke="#2E9B1E" strokeWidth="6" strokeLinecap="round" />
          </svg>
          <svg className="ch-corazon" viewBox="0 0 48 44" fill="none" aria-hidden="true">
            <path
              d="M 24,40 C 12,31 4,23 4,14 C 4,8 9,4 15,4 C 19,4 22,7 24,10 C 26,7 29,4 33,4 C 39,4 44,8 44,14 C 44,23 36,31 24,40 Z"
              stroke="#2E9B1E"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Foto con borde curvo y arco verde */}
      <div className="ch-foto-wrap">
        <img src={perroGato} alt="Perro y gato juntos" className="ch-foto" />
      </div>

      {/* Frase sobre la foto */}
      <div className="ch-frase" aria-hidden="true">
        <span>¡Juntos</span>
        <span>podemos cambiar</span>
        <span>sus vidas!</span>
        <svg className="ch-frase-doodle" viewBox="0 0 150 40" fill="none">
          <path d="M 4,30 C 34,22 64,18 96,20" stroke="#2E9B1E" strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M 122,36 C 112,29 106,23 106,16 C 106,11 110,8 114,8 C 117,8 120,10 122,13 C 124,10 127,8 130,8 C 134,8 138,11 138,16 C 138,23 132,29 122,36 Z"
            stroke="#2E9B1E"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}

export default ContactoHero;
