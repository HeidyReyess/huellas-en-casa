import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, LogIn, PawPrint, ArrowRightCircle } from 'lucide-react';
import { useAuth } from '../../contexto/AuthContext';
import gatoperro from '../../img/general/perro-gato-transparente.png';
import '../../css/Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // Si viene de presionar "Adoptar", aquí llega qué mascota quería
  const adopcion = location.state?.adoptarId ? location.state : null;

  const manejarLogin = async () => {
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Por favor completa todos los campos.');
      return;
    }

    try {
      setCargando(true);
      const res = await login({ email, password });
      if (res.usuario && res.usuario.rol === 'admin') {
        navigate('/admin');
      } else {
        // Vuelve a Mascotas y continúa con la adopción si la había
        navigate('/mascotas', { state: adopcion });
      }
    } catch (err) {
      setError(err.message || 'Error al iniciar sesión.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-pagina">
      {/* Ondas verdes grandes en la parte derecha e inferior derecha */}
      <div className="login-ondas-fondo">
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="login-ondas-svg"
          fill="none"
        >
          <defs>
            <linearGradient id="loginGradVerde" x1="0%" y1="0%" x2="100%" y2="80%">
              <stop offset="0%" stopColor="#4CAF1A" />
              <stop offset="100%" stopColor="#2E8B0E" />
            </linearGradient>
            <linearGradient id="loginGradSuave" x1="0%" y1="0%" x2="100%" y2="80%">
              <stop offset="0%" stopColor="#EAF3E3" />
              <stop offset="100%" stopColor="#CBE8BA" />
            </linearGradient>
          </defs>
          {/* Capa suave */}
          <path
            d="M 560,420 C 700,330 830,300 990,250 C 1160,195 1250,60 1440,40 L 1440,420 Z"
            fill="url(#loginGradSuave)"
          />
          {/* Capa intermedia */}
          <path
            d="M 760,420 C 900,360 1040,330 1180,285 C 1300,240 1360,150 1440,125 L 1440,420 Z"
            fill="#8BD446"
            opacity="0.8"
          />
          {/* Capa frontal verde intenso */}
          <path
            d="M 900,420 C 1080,385 1220,365 1320,305 C 1380,268 1410,235 1440,215 L 1440,420 Z"
            fill="url(#loginGradVerde)"
          />
        </svg>
      </div>

      <div className="login-contenedor">
        {/* ZONA IZQUIERDA: Foto perro y gato, corazón verde y huellas lilas */}
        <div className="login-zona-izquierda">
          <PawPrint size={40} fill="#C9CCE8" color="#C9CCE8" className="login-paw-lila login-paw-lila-1" />
          <PawPrint size={28} fill="#C9CCE8" color="#C9CCE8" className="login-paw-lila login-paw-lila-2" />

          {/* Corazón verde de trazo dibujado */}
          <div className="login-corazon-doodle">
            <svg viewBox="0 0 52 48" fill="none" width="50" height="46">
              <path
                d="M 26,42 C 13,32 4,22 4,13 C 4,6 9.5,2 16,2 C 20.5,2 24,4.5 26,7 C 28,4.5 31.5,2 36,2 C 42.5,2 48,6 48,13 C 48,22 39,32 26,42 Z"
                stroke="#3E7B2E"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="login-imagen-wrapper">
            <img src={gatoperro} alt="Perro y gato sonrientes" className="login-imagen-pets" />
          </div>
        </div>

        {/* ZONA CENTRO: Tarjeta de Login */}
        <div className="login-tarjeta">
          {/* Círculo verde claro (#DDEFD3) de 110px con huella azul oscuro y rayitas verdes */}
          <div className="login-badge-protruding">
            <div className="login-badge-circulo">
              <PawPrint size={52} fill="#1B2A4A" color="#1B2A4A" />
            </div>
            <svg viewBox="0 0 38 30" fill="none" width="36" height="28" className="login-badge-rayas">
              <path d="M 6,20 L 26,4" stroke="#5FC21E" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M 4,24 L 34,19" stroke="#5FC21E" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M 6,28 L 28,32" stroke="#5FC21E" strokeWidth="3.6" strokeLinecap="round" />
            </svg>
          </div>

          {/* Encabezado */}
          <div className="login-encabezado">
            <h1 className="login-titulo">
              ¡Hola de nuevo! <PawPrint size={36} fill="#1B2A4A" color="#1B2A4A" className="login-titulo-paw" />
            </h1>
            <p className="login-subtitulo">Inicia sesión para continuar en Huellas en Casa</p>
          </div>

          {/* Aviso cuando viene de presionar "Adoptar" */}
          {adopcion && (
            <div className="login-aviso-adopcion">
              🐾 Inicia sesión o regístrate para continuar con la adopción de <strong>{adopcion.adoptarNombre}</strong>
            </div>
          )}

          {/* Mensaje de error arriba del botón */}
          {error && <div className="login-alerta-error">{error}</div>}

          {/* Inputs */}
          <div className="login-cuerpo">
            <div className="login-campo">
              <label className="login-label">
                <Mail size={18} className="login-label-icono" />
                <span>Correo electrónico</span>
              </label>
              <div className="login-input-wrapper">
                <Mail size={20} color="#1B2A4A" className="login-input-icono" />
                <input
                  type="email"
                  placeholder="tucorreo@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="login-input"
                />
              </div>
            </div>

            <div className="login-campo">
              <label className="login-label">
                <Lock size={18} className="login-label-icono" />
                <span>Contraseña</span>
              </label>
              <div className="login-input-wrapper">
                <Lock size={20} color="#1B2A4A" className="login-input-icono" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="login-input"
                />
              </div>
            </div>

            {/* Botón de ancho completo alto 60px */}
            <button
              type="button"
              className="login-btn-ingresar"
              onClick={manejarLogin}
              disabled={cargando}
            >
              <LogIn size={22} className="login-btn-icono" />
              <span>{cargando ? 'Ingresando...' : 'Iniciar Sesión'}</span>
            </button>
          </div>

          {/* Línea divisoria gris con pequeña huella azul en el centro */}
          <div className="login-divisor-fila">
            <span className="login-divisor-linea"></span>
            <PawPrint size={16} fill="#1B2A4A" color="#1B2A4A" className="login-divisor-paw" />
            <span className="login-divisor-linea"></span>
          </div>

          {/* Enlace a Registro */}
          <div className="login-footer-link">
            <span>¿No tienes una cuenta? </span>
            <Link to="/registro" state={adopcion} className="login-link-registro">
              <span>Regístrate aquí</span>
              <ArrowRightCircle size={18} className="login-link-icono" />
            </Link>
          </div>
        </div>

        {/* ZONA DERECHA: "Adopta, da amor" con trazo curvo, corazón y huellas verdes */}
        <div className="login-zona-derecha">
          <PawPrint size={46} fill="#CFE5C0" color="#CFE5C0" className="login-paw-verde-top" />

          <div className="login-doodle-adopta">
            <div className="login-adopta-linea1">Adopta,</div>
            <div className="login-adopta-linea2">
              da <span className="login-palabra-amor">amor</span>
            </div>

            <div className="login-adopta-trazo-fila">
              <svg viewBox="0 0 230 20" fill="none" className="login-adopta-subrayado" width="210" height="18">
                <path d="M 4,14 C 65,3 155,3 224,12" stroke="#3E7B2E" strokeWidth="4" strokeLinecap="round" />
              </svg>
              <svg viewBox="0 0 46 44" fill="none" className="login-adopta-corazon" width="42" height="40">
                <path
                  d="M 23,36 C 12,28 4,20 4,12 C 4,6 9,2 15,2 C 19.5,2 22.5,4.5 23,6.5 C 23.5,4.5 26.5,2 31,2 C 37,2 42,6 42,12 C 42,20 34,28 23,36 Z"
                  stroke="#1B2A4A"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <PawPrint size={42} fill="#CFE5C0" color="#CFE5C0" className="login-paw-verde-bottom" />
        </div>
      </div>
    </div>
  );
}

export default Login;
