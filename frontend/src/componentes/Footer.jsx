import React from "react";
import { PawPrint } from "lucide-react";
import "../css/Footer.css";

function Footer() {
  return (
    <footer className="app-footer">
      {/* Borde superior en onda que encaja con las ondas de arriba */}
      <div className="footer-wave-top">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="footer-wave-top-svg"
          fill="none"
        >
          <path
            d="M 0,20 C 380,50 860,8 1440,28 L 1440,60 L 0,60 Z"
            fill="#0F2148"
          />
        </svg>
      </div>

      {/* Huellas decorativas azul grisáceo semitransparentes (#2A3B66) de fondo */}
      <PawPrint size={52} fill="#2A3B66" color="#2A3B66" className="footer-paw-bg footer-paw-bg-izq1" />
      <PawPrint size={34} fill="#2A3B66" color="#2A3B66" className="footer-paw-bg footer-paw-bg-izq2" />
      <PawPrint size={44} fill="#2A3B66" color="#2A3B66" className="footer-paw-bg footer-paw-bg-der" />

      {/* Onda más clara en la parte inferior (#16295A) */}
      <div className="footer-wave-bottom-accent">
        <svg
          viewBox="0 0 1440 65"
          preserveAspectRatio="none"
          className="footer-wave-bottom-svg"
          fill="none"
        >
          <path
            d="M 0,38 C 360,12 900,58 1440,24 L 1440,65 L 0,65 Z"
            fill="#16295A"
            opacity="0.55"
          />
        </svg>
      </div>

      <div className="footer-contenido">
        {/* Centro: línea fina gris, huella verde, Huellas en Casa en Fredoka 600 de 28px, huella verde, línea fina gris */}
        <div className="footer-marca-centro">
          <span className="footer-linea-fina"></span>
          <PawPrint size={24} fill="#4CAF1A" color="#4CAF1A" className="footer-paw-verde" />
          <span className="footer-marca-texto">Huellas en Casa</span>
          <PawPrint size={24} fill="#4CAF1A" color="#4CAF1A" className="footer-paw-verde" />
          <span className="footer-linea-fina"></span>
        </div>

        {/* Derecha: "Adoptar es amar ♡" en Caveat blanco de 32px con trazo verde curvo debajo */}
        <div className="footer-doodle-derecha">
          <span className="footer-doodle-texto">Adoptar es amar ♡</span>
          <svg viewBox="0 0 140 14" fill="none" className="footer-doodle-trazo" width="130" height="12">
            <path
              d="M 2,8 C 45,2 95,3 138,9"
              stroke="#4CAF1A"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
