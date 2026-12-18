import React from "react";
import { Link } from "react-router-dom";
import { PawPrint } from "lucide-react";
import gatoperro from "../img/general/gato_perro.png";
import "../css/Header.css";

function Header() {
  return (
    <header className="hero-section">
      {/* Onda verde grande en la esquina inferior izquierda del hero detrás del botón */}
      <div className="hero-onda-izq-wrapper">
        <svg
          viewBox="0 0 520 280"
          preserveAspectRatio="none"
          className="hero-onda-izq-svg"
          fill="none"
        >
          <defs>
            <linearGradient id="heroOndaIzqGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3E9B2A" />
              <stop offset="55%" stopColor="#5FC21E" />
              <stop offset="100%" stopColor="#8BD446" />
            </linearGradient>
            <linearGradient id="heroOndaIzqClaro" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E3F2D6" />
              <stop offset="100%" stopColor="#C6E6A8" />
            </linearGradient>
          </defs>
          <path
            d="M 0,30 C 140,30 300,100 420,190 C 470,230 495,255 520,280 L 0,280 Z"
            fill="url(#heroOndaIzqClaro)"
          />
          <path
            d="M 0,80 C 120,80 240,130 350,205 C 400,240 440,265 480,280 L 0,280 Z"
            fill="url(#heroOndaIzqGrad)"
          />
        </svg>
      </div>

      {/* Huellas decorativas lilas en el lateral izquierdo */}
      <div className="hero-paw-lila hero-paw-lila-1">
        <PawPrint size={38} fill="#C9CCE8" color="#C9CCE8" />
      </div>
      <div className="hero-paw-lila hero-paw-lila-2">
        <PawPrint size={26} fill="#C9CCE8" color="#C9CCE8" />
      </div>

      <div className="hero-container">
        {/* Columna izquierda: Textos y llamada a la acción en la mitad izquierda sin tocar al perro */}
        <div className="hero-texto-col">
          <div className="hero-subtag">
            <span className="hero-subtag-corazon">♥</span> Más que mascotas...
          </div>

          <h1 className="hero-titulo">
            <span className="hero-titulo-familia">Son familia</span>
            <span className="hero-titulo-siempre-fila">
              <span className="hero-titulo-siempre">para siempre</span>
              {/* Corazón verde de trazo SVG (stroke #3E7B2E, 4px, sin relleno, unos 90px) que sale desde la "e" final */}
              <svg
                className="hero-corazon-trazo"
                viewBox="0 0 100 70"
                fill="none"
                width="96"
                height="67"
                aria-hidden="true"
              >
                {/* Línea que sale de la "e", entra por la punta del corazón, lo dibuja y sale con una colita */}
                <path
                  d="M 2,60 C 16,63 32,62 50,54 C 36,45 26,35 27,23 C 28,11 44,8 50,21 C 56,8 72,11 73,23 C 74,35 64,45 50,54 C 60,60 74,63 88,58 C 92,56 95,53 97,50"
                  stroke="#3E9B2A"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h1>

          <p className="hero-descripcion">
            En <strong className="hero-marca-destacada">Huellas en Casa</strong> conectamos corazones
            <br className="hero-br-desktop" />
            con peludos que están esperando una segunda oportunidad.
          </p>

          <Link to="/mascotas" className="hero-btn-conoce">
            <PawPrint size={20} fill="#ffffff" color="#ffffff" className="hero-btn-paw" />
            <span>Conoce nuestras mascotas</span>
            <span className="hero-btn-flecha">→</span>
          </Link>
        </div>

        {/* Elementos flotantes sobre la foto: rayos en abanico, nota sin caja y huella verde */}
        <div className="hero-decoraciones-flotantes">
          {/* 3 rayitas verdes separadas en abanico (#5FC21E, stroke 4px, stroke-linecap round) */}
          <div className="hero-rayitas-perro">
            <svg viewBox="0 0 50 44" fill="none" width="48" height="42" className="hero-rayitas-perro-svg">
              {/* Tres rayitas cortas en abanico que apuntan hacia el perro (abajo a la derecha) */}
              <line x1="30" y1="4" x2="37" y2="15" stroke="#4CAF1A" strokeWidth="5" strokeLinecap="round" />
              <line x1="10" y1="16" x2="27" y2="24" stroke="#4CAF1A" strokeWidth="5" strokeLinecap="round" />
              <line x1="8" y1="34" x2="25" y2="33" stroke="#4CAF1A" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>

          {/* Frase "Ellos también merecen un hogar" sin caja, con text-shadow blanco, trazo curvo y corazón abajo a la derecha */}
          <div className="hero-nota-hogar">
            <span className="hero-nota-linea1">Ellos también</span>
            <span className="hero-nota-linea2">
              merecen un <span className="hero-palabra-hogar">hogar</span>
            </span>
            <div className="hero-nota-abajo-fila">
              <svg
                viewBox="0 0 150 14"
                fill="none"
                className="hero-nota-subrayado"
                width="145"
                height="12"
                aria-hidden="true"
              >
                <path
                  d="M 4,8 C 45,2 95,2 146,8"
                  stroke="#3E7B2E"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <svg
                className="hero-nota-corazon"
                viewBox="0 0 42 42"
                fill="none"
                width="36"
                height="36"
                aria-hidden="true"
              >
                <path
                  d="M 21,34 C 11,26 4,19 4,12 C 4,6.5 8.5,3 14,3 C 18,3 20.5,5.5 21,7 C 21.5,5.5 24,3 28,3 C 33.5,3 38,6.5 38,12 C 38,19 31,26 21,34 Z"
                  fill="rgba(255,255,255,0.75)"
                  stroke="#2D6A1F"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Foto del hero con desvanecimiento de bordes izquierdo e inferior */}
      <div className="hero-imagen-wrapper">
        <div className="hero-imagen-fade-container">
          <img
            src={gatoperro}
            alt="Perro y gato descansando juntos en un hogar amoroso"
            className="hero-imagen-principal"
          />
        </div>
      </div>

      {/* Ondas verdes SVG inferiores en degradado */}
      <div className="hero-ondas-bottom">
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="hero-ondas-svg"
        >
          <defs>
            <linearGradient id="heroGradClaro" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EAF3E3" />
              <stop offset="100%" stopColor="#CFE8B8" />
            </linearGradient>
            <linearGradient id="heroGradMedio" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B9E08F" />
              <stop offset="100%" stopColor="#8BD446" />
            </linearGradient>
            <linearGradient id="heroGradFuerte" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6CC62C" />
              <stop offset="100%" stopColor="#3E9B2A" />
            </linearGradient>
          </defs>

          {/* Capa 1: colina verde muy clara que sube hacia la derecha */}
          <path
            fill="url(#heroGradClaro)"
            d="M0,175 C240,150 480,200 720,180 C940,160 1080,95 1220,70 C1320,52 1390,40 1440,34 L1440,220 L0,220 Z"
          />
          {/* Capa 2: verde medio */}
          <path
            fill="url(#heroGradMedio)"
            d="M780,220 C960,200 1100,140 1240,112 C1330,95 1400,86 1440,82 L1440,220 Z"
          />
          {/* Capa 3: verde intenso */}
          <path
            fill="url(#heroGradFuerte)"
            d="M940,220 C1090,206 1220,170 1330,150 C1385,140 1420,134 1440,132 L1440,220 Z"
          />
          {/* Curva blanca que abre paso a la sección siguiente */}
          <path
            fill="#ffffff"
            d="M0,220 C300,220 540,206 780,196 C1020,186 1240,200 1440,214 L1440,220 L0,220 Z"
          />
        </svg>
      </div>
    </header>
  );
}

export default Header;
