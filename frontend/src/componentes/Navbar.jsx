import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, Home, PawPrint, Phone, ShieldCheck, LogIn, User, LogOut, ClipboardList, Menu, X } from "lucide-react";
import { useAuth } from "../contexto/AuthContext";
import logo from "../img/general/logo-huellas.png";
import "../css/Navbar.css";

function Navbar() {
  const ubicacion = useLocation();
  const rutaActual = ubicacion.pathname;
  const { usuario, estaAutenticado, esAdmin, logout } = useAuth();
  // Menú ☰ del celular: abierto o cerrado
  const [menuAbierto, setMenuAbierto] = useState(false);
  const cerrarMenu = () => setMenuAbierto(false);

  // Al cambiar de página, el menú del celular se cierra
  useEffect(() => {
    setMenuAbierto(false);
  }, [rutaActual]);

  const enlaces = [
    { texto: "Inicio", ruta: "/", icono: Home, relleno: false },
    { texto: "Mascotas", ruta: "/mascotas", icono: PawPrint, relleno: true },
    { texto: "Contacto", ruta: "/contacto", icono: Phone, relleno: true },
  ];

  if (esAdmin) {
    enlaces.push({ texto: "Admin", ruta: "/admin", icono: ShieldCheck, relleno: false });
  } else if (estaAutenticado) {
    // El adoptante ve el estado de sus solicitudes
    enlaces.push({ texto: "Mis solicitudes", ruta: "/mis-solicitudes", icono: ClipboardList, relleno: false });
  }

  return (
    <nav className="navbar">
      {/* Huellas lilas decorativas que no tocan ningún texto: una arriba a la izquierda del logo y otra a la derecha del botón Registro */}
      <PawPrint
        size={32}
        fill="#C9CCE8"
        color="#C9CCE8"
        className="navbar-paw-lila navbar-paw-izq-logo"
      />
      <PawPrint
        size={28}
        fill="#C9CCE8"
        color="#C9CCE8"
        className="navbar-paw-lila navbar-paw-der-registro"
      />

      <div className="navbar-contenido">
        {/* Logo grande que sobresale hacia abajo con sombra blanca suave + Nombre */}
        <Link to="/" className="navbar-marca">
          <div className="navbar-logo-wrapper">
            <img src={logo} alt="Huellas en Casa" className="navbar-logo" />
          </div>
          <div className="navbar-nombre-bloque">
            <span className="navbar-nombre-huellas">Huellas</span>
            <span className="navbar-nombre-encasa">en Casa</span>
          </div>
        </Link>

        {/* Botón ☰ (solo se ve en el celular) */}
        <button
          type="button"
          className="navbar-btn-menu"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
        >
          {menuAbierto ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* En el computador se ve en una fila; en el celular es el panel que abre el ☰ */}
        <div className={`navbar-menu ${menuAbierto ? "abierto" : ""}`}>
        {/* Enlaces centrales con letra gruesa e íconos */}
        <div className="navbar-enlaces">
          {enlaces.map((enlace) => {
            const Icono = enlace.icono;
            const esActivo = rutaActual === enlace.ruta;
            return (
              <Link
                key={enlace.ruta}
                to={enlace.ruta}
                onClick={cerrarMenu}
                className={`navbar-link ${esActivo ? "navbar-link-activo" : ""}`}
              >
                <Icono
                  size={19}
                  className="navbar-link-icono"
                  fill={enlace.relleno ? "currentColor" : "none"}
                />
                <span>{enlace.texto}</span>
              </Link>
            );
          })}
        </div>

        {/* Acciones derecha: búsqueda, divisor, ingresar y registro grande */}
        <div className="navbar-acciones">
          <Link to="/mascotas" className="navbar-btn-buscar" aria-label="Buscar mascotas" onClick={cerrarMenu}>
            <Search size={21} color="#1B2A4A" strokeWidth={2.4} />
          </Link>

          <span className="navbar-divisor">|</span>

          {!estaAutenticado ? (
            <div className="navbar-auth-botones">
              <Link to="/login" className="navbar-link-login" onClick={cerrarMenu}>
                <LogIn size={19} strokeWidth={2.3} />
                <span>Ingresar</span>
              </Link>
              <Link to="/registro" className="navbar-btn-registro" onClick={cerrarMenu}>
                <User size={19} fill="#ffffff" color="#ffffff" />
                <span>Registro</span>
              </Link>
            </div>
          ) : (
            <div className="navbar-auth-usuario">
              <span className="navbar-usuario-saludo">
                🐾 {usuario?.nombre?.split(" ")[0]}
              </span>
              <button
                type="button"
                className="navbar-btn-salir"
                onClick={() => { cerrarMenu(); logout(); }}
                aria-label="Cerrar sesión"
              >
                <LogOut size={16} />
                <span>Salir</span>
              </button>
            </div>
          )}
        </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
