import React from "react";
import { PawPrint } from "lucide-react";
import perroGato from "../img/general/perro-gato-banner.png";
import "../css/MascotasBanner.css";

function MascotasBanner() {
  return (
    <section className="mb-banner">
      {/* Manchas verdes de fondo */}
      <svg className="mb-fondo" viewBox="0 0 1440 340" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,0 L0,90 C60,80 90,40 70,0 Z" fill="#CDE8B6" />
        <path d="M0,340 L0,200 C60,200 100,260 110,340 Z" fill="#A9D987" />
        <path d="M1440,0 L1440,170 C1370,150 1330,90 1360,40 C1375,15 1400,5 1440,0 Z" fill="#DDEFD0" />
        <path d="M1440,340 L1440,230 C1390,240 1360,290 1350,340 Z" fill="#A9D987" />
        <path d="M0,340 C300,322 600,336 900,326 C1150,318 1300,332 1440,322 L1440,340 Z" fill="#ffffff" />
      </svg>

      {/* Huellas */}
      <PawPrint size={44} fill="#9ED86A" color="#9ED86A" className="mb-huella mb-huella-1" />
      <PawPrint size={46} fill="#9ED86A" color="#9ED86A" className="mb-huella mb-huella-2" />
      <PawPrint size={40} fill="#9ED86A" color="#9ED86A" className="mb-huella mb-huella-3" />

      {/* Texto izquierdo */}
      <div className="mb-texto">
        <div className="mb-titulo-fila">
          <PawPrint size={96} fill="#1B2A4A" color="#1B2A4A" className="mb-titulo-huella" />
          <h1 className="mb-titulo">
            Nuestras
            <br />
            Mascotas
          </h1>
          <svg className="mb-titulo-corazon" viewBox="0 0 60 56" fill="none" aria-hidden="true">
            <path
              d="M 30,50 C 15,39 5,28 5,17 C 5,9 11,4 18,4 C 23,4 27,7 30,11 C 33,7 37,4 42,4 C 49,4 55,9 55,17 C 55,28 45,39 30,50 Z"
              stroke="#2E9B1E"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="mb-subtitulo">
          Conoce a nuestros amigos de cuatro patas.
          <br />
          ¡Tal vez tu próxima gran aventura tenga patas!
        </p>
        <svg className="mb-trazo" viewBox="0 0 320 24" fill="none" aria-hidden="true">
          <path d="M 4,20 C 90,6 200,2 316,10" stroke="#2E9B1E" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Foto */}
      <img src={perroGato} alt="Perro y gato juntos" className="mb-foto" />

      {/* Frase derecha */}
      <div className="mb-frase" aria-hidden="true">
        <span>Adopta,</span>
        <span className="mb-frase-2">da amor</span>
        <svg className="mb-frase-doodle" viewBox="0 0 220 70" fill="none">
          <path d="M 4,56 C 50,44 100,38 150,36" stroke="#2E9B1E" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M 190,60 C 176,49 168,40 168,28 C 168,20 173,14 180,14 C 185,14 188,17 190,22 C 192,17 195,14 200,14 C 207,14 212,20 212,28 C 212,40 204,49 190,60 Z"
            stroke="#2E9B1E"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}

export default MascotasBanner;
