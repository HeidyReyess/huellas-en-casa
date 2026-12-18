import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { User, Mail, Lock, UserPlus, PawPrint, Plus, Eye, EyeOff, ArrowRightCircle } from 'lucide-react';
import { useAuth } from '../../contexto/AuthContext';
import perroGato from '../../img/general/perro-gato-transparente.png';
import '../../css/Registro.css';

function Registro() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verPassword, setVerPassword] = useState(false);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const { registro } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // Si viene de presionar "Adoptar", aquí llega qué mascota quería
  const adopcion = location.state?.adoptarId ? location.state : null;

  const manejarRegistro = async () => {
    setError('');
    if (!nombre.trim() || !email.trim() || !password.trim()) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    try {
      setCargando(true);
      // Nunca enviar rol: el backend lo asigna siempre como adoptante
      await registro({ nombre, email, password });
      // Vuelve a Mascotas y continúa con la adopción si la había
      navigate('/mascotas', { state: adopcion });
    } catch (err) {
      setError(err.message || 'Error al registrar usuario.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="registro-pagina">
      {/* Colinas verdes de la derecha y ola de abajo */}
      <svg className="registro-ondas" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 1000,600 C 1150,520 1200,300 1440,230 L 1440,600 Z" fill="#E6F3DC" />
        <path d="M 1060,600 C 1200,540 1280,420 1440,380 L 1440,600 Z" fill="#B8E08F" />
        <path d="M 0,540 C 300,500 560,560 860,555 C 1100,550 1260,520 1440,470 L 1440,600 L 0,600 Z" fill="#7ED321" />
        <path d="M 0,575 C 320,545 640,590 940,580 C 1180,572 1320,555 1440,535 L 1440,600 L 0,600 Z" fill="#3E9B1E" />
      </svg>

      {/* Huellas verdes claras */}
      <PawPrint size={52} fill="#D6EBC8" color="#D6EBC8" className="registro-huella registro-huella-1" />
      <PawPrint size={40} fill="#D6EBC8" color="#D6EBC8" className="registro-huella registro-huella-2" />
      <PawPrint size={58} fill="#D6EBC8" color="#D6EBC8" className="registro-huella registro-huella-3" />
      <PawPrint size={44} fill="#D6EBC8" color="#D6EBC8" className="registro-huella registro-huella-4" />
      <PawPrint size={54} fill="#D6EBC8" color="#D6EBC8" className="registro-huella registro-huella-5" />

      <div className="registro-contenedor">
        {/* ZONA IZQUIERDA: perro y gato */}
        <div className="registro-zona-izquierda">
          <svg className="registro-corazon-doodle" viewBox="0 0 60 56" fill="none" aria-hidden="true">
            <path
              d="M 30,50 C 15,39 5,28 5,17 C 5,9 11,4 18,4 C 23,4 27,7 30,11 C 33,7 37,4 42,4 C 49,4 55,9 55,17 C 55,28 45,39 30,50 C 28,52 26,54 24,55"
              stroke="#4CAF1A"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <img src={perroGato} alt="Perro y gato juntos" className="registro-imagen" />
        </div>

        {/* ZONA CENTRO: tarjeta */}
        <div className="registro-tarjeta">
          <div className="registro-badge">
            <div className="registro-badge-circulo">
              <User size={50} fill="#1B2A4A" color="#1B2A4A" />
              <span className="registro-badge-mas">
                <Plus size={16} color="#ffffff" strokeWidth={3.5} />
              </span>
            </div>
            <svg viewBox="0 0 38 34" fill="none" width="36" height="32" className="registro-badge-rayas">
              <path d="M 6,18 L 22,2" stroke="#4CAF1A" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M 6,22 L 32,18" stroke="#4CAF1A" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M 6,28 L 26,32" stroke="#4CAF1A" strokeWidth="3.6" strokeLinecap="round" />
            </svg>
          </div>

          <div className="registro-encabezado">
            <h1 className="registro-titulo">
              Crear tu cuenta <PawPrint size={36} fill="#1B2A4A" color="#1B2A4A" />
            </h1>
            <p className="registro-subtitulo">Únete a Huellas en Casa y encuentra a tu nuevo amigo</p>
          </div>

          {adopcion && (
            <div className="registro-aviso-adopcion">
              🐾 Crea tu cuenta para continuar con la adopción de <strong>{adopcion.adoptarNombre}</strong>
            </div>
          )}

          {error && <div className="registro-alerta-error">{error}</div>}

          <div className="registro-cuerpo">
            <div className="registro-campo">
              <label className="registro-label">
                <User size={18} fill="#1B2A4A" color="#1B2A4A" />
                <span>Nombre completo</span>
              </label>
              <div className="registro-input-wrapper">
                <User size={20} className="registro-input-icono" />
                <input
                  type="text"
                  placeholder="Ej. Heidy Rodríguez"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="registro-input"
                />
              </div>
            </div>

            <div className="registro-campo">
              <label className="registro-label">
                <Mail size={18} color="#ffffff" fill="#1B2A4A" />
                <span>Correo electrónico</span>
              </label>
              <div className="registro-input-wrapper">
                <Mail size={20} className="registro-input-icono" />
                <input
                  type="email"
                  placeholder="tucorreo@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="registro-input"
                />
              </div>
            </div>

            <div className="registro-campo">
              <label className="registro-label">
                <Lock size={18} color="#1B2A4A" strokeWidth={2.6} />
                <span>Contraseña</span>
              </label>
              <div className="registro-input-wrapper">
                <Lock size={20} className="registro-input-icono" />
                <input
                  type={verPassword ? 'text' : 'password'}
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="registro-input registro-input--password"
                />
                <button
                  type="button"
                  className="registro-btn-ojo"
                  onClick={() => setVerPassword(!verPassword)}
                  aria-label={verPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                >
                  {verPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>
            </div>

            <button
              type="button"
              className="registro-btn-crear"
              onClick={manejarRegistro}
              disabled={cargando}
            >
              <UserPlus size={24} />
              <span>{cargando ? 'Creando cuenta...' : 'Crear Cuenta'}</span>
            </button>
          </div>

          <div className="registro-divisor">
            <span className="registro-divisor-linea" />
            <PawPrint size={16} fill="#1B2A4A" color="#1B2A4A" />
            <span className="registro-divisor-linea" />
          </div>

          <div className="registro-footer">
            <span>¿Ya tienes una cuenta?</span>
            <Link to="/login" state={adopcion} className="registro-link-login">
              <span>Inicia sesión aquí</span>
              <ArrowRightCircle size={20} fill="#2E9B1E" color="#ffffff" />
            </Link>
          </div>
        </div>

        {/* ZONA DERECHA: "Adopta, da amor" */}
        <div className="registro-zona-derecha">
          <div className="registro-adopta">
            <div className="registro-adopta-linea">Adopta,</div>
            <div className="registro-adopta-linea">
              da <span className="registro-adopta-amor">amor</span>
            </div>
            <svg className="registro-adopta-trazo" viewBox="0 0 300 70" fill="none" aria-hidden="true">
              <path d="M 4,60 C 80,40 170,30 250,34" stroke="#2E9B1E" strokeWidth="4.5" strokeLinecap="round" />
              <path
                d="M 270,62 C 258,52 248,42 248,30 C 248,22 254,17 260,17 C 265,17 268,20 270,24 C 272,20 276,17 281,17 C 288,17 294,22 294,30 C 294,42 284,52 270,62 C 266,65 262,67 258,68"
                stroke="#2E9B1E"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Registro;
