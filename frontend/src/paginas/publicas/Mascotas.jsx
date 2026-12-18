import React, { useState, useMemo, useEffect, useCallback } from "react";
import { llamarApi } from "../../componentes/api";
import MascotasBanner from "../../componentes/MascotasBanner";
import Buscador from "../../componentes/Buscador";
import Filtros from "../../componentes/Filtros";
import ListaMascotas from "../../componentes/ListaMascotas";
import ModalMascota from "../../componentes/ModalMascota";
import SolicitudAdopcion from "../../componentes/SolicitudAdopcion";
import FormularioMascota from "../../componentes/FormularioMascota";
import { useAuth } from "../../contexto/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import { PawPrint } from "lucide-react";
import "../../css/Mascotas.css";

function Mascotas() {
  const [mascotas, setMascotas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [busqueda, setBusqueda] = useState("");
  const [tipo, setTipo] = useState("Todos");
  const [edad, setEdad] = useState("Todas");
  const [raza, setRaza] = useState("Todas");
  const [caracteristica, setCaracteristica] = useState("Todas");
  const [favoritos, setFavoritos] = useState([]);
  const [seleccionada, setSeleccionada] = useState(null);
  const [paraAdoptar, setParaAdoptar] = useState(null);
  const [formAbierto, setFormAbierto] = useState(false);
  const [mascotaAEditar, setMascotaAEditar] = useState(null);

  const { token, usuario, esAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const cargarMascotas = useCallback(async () => {
    try {
      setCargando(true);
      setError("");
      const data = await llamarApi("/mascotas");
      const lista = Array.isArray(data) ? data : [];
      setMascotas(lista);

      // Si hay un modal abierto, refrescar los datos de esa mascota
      setSeleccionada((selActual) => {
        if (!selActual) return null;
        return lista.find((m) => String(m.id) === String(selActual.id)) || selActual;
      });
    } catch (err) {
      setError(err.message || "Error al cargar las mascotas.");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarMascotas();
  }, [cargarMascotas]);

  const toggleFavorito = (id) => {
    const idString = String(id);
    setFavoritos((f) =>
      f.includes(idString) ? f.filter((x) => x !== idString) : [...f, idString]
    );
  };

  // Botón "Adoptar" de la tarjeta: abre directo la solicitud.
  // Si no ha iniciado sesión, lo manda al login recordando qué mascota quería.
  const adoptar = (mascota) => {
    if (!token || !usuario) {
      navigate("/login", { state: { adoptarId: mascota.id, adoptarNombre: mascota.nombre } });
      return;
    }
    setParaAdoptar(mascota);
  };

  // Al volver del login/registro: abrir automáticamente la solicitud de esa mascota
  const adoptarPendiente = location.state?.adoptarId;
  useEffect(() => {
    if (!adoptarPendiente || !token || esAdmin || mascotas.length === 0) return;
    const mascota = mascotas.find((m) => String(m.id) === String(adoptarPendiente));
    if (mascota && mascota.disponible !== false) setParaAdoptar(mascota);
    // Borrar el dato para que no se vuelva a abrir al recargar
    navigate(location.pathname, { replace: true, state: null });
  }, [adoptarPendiente, token, esAdmin, mascotas, navigate, location.pathname]);

  // Solo admin: crear o editar desde esta página
  const abrirFormulario = (mascota) => {
    setMascotaAEditar(mascota || null);
    setFormAbierto(true);
  };

  const cerrarFormulario = () => {
    setFormAbierto(false);
    setMascotaAEditar(null);
  };

  const limpiarFiltros = () => {
    setBusqueda("");
    setTipo("Todos");
    setEdad("Todas");
    setRaza("Todas");
    setCaracteristica("Todas");
  };

  const mascotasFiltradas = useMemo(() => {
    return mascotas.filter((m) => {
      const coincideBusqueda = (m.nombre + " " + m.raza)
        .toLowerCase()
        .includes(busqueda.toLowerCase());
      const coincideTipo = tipo === "Todos" || m.tipo === tipo;
      const coincideEdad = edad === "Todas" || m.edadCategoria === edad;
      const coincideRaza =
        raza === "Todas" ||
        m.raza.toLowerCase().includes(raza.toLowerCase());
      const coincideCaracteristica =
        caracteristica === "Todas" ||
        (Array.isArray(m.caracteristicas) && m.caracteristicas.includes(caracteristica));
      return (
        coincideBusqueda &&
        coincideTipo &&
        coincideEdad &&
        coincideRaza &&
        coincideCaracteristica
      );
    });
  }, [mascotas, busqueda, tipo, edad, raza, caracteristica]);

  return (
    <div className="mascotas-pagina">
      {/* ── Banner de Encabezado ───────────────────────── */}
      <MascotasBanner />

      <div className="mascotas-contenedor-ancho">
        {/* ── Buscador + Filtros en una sola barra ───────── */}
        <div className="mascotas-barra">
          <Buscador valor={busqueda} onCambiar={setBusqueda} />
          <Filtros
            tipo={tipo}
            edad={edad}
            raza={raza}
            caracteristica={caracteristica}
            onCambiarTipo={setTipo}
            onCambiarEdad={setEdad}
            onCambiarRaza={setRaza}
            onCambiarCaracteristica={setCaracteristica}
            onLimpiar={limpiarFiltros}
          />
        </div>

        {/* ── Título del catálogo ───────────────────────── */}
        <div className="mascotas-catalogo-titulo">
          <PawPrint size={34} fill="#1B2A4A" color="#1B2A4A" />
          <h2>Lista de Mascotas</h2>
          <span className="mascotas-catalogo-linea" />
        </div>

        {/* ── Estados de Carga y Error ──────────────────── */}
        {cargando && (
          <div className="mascotas-estado-mensaje cargando">
            <span>🐾 Cargando mascotas disponibles...</span>
          </div>
        )}

        {error && !cargando && (
          <div className="mascotas-estado-mensaje error">
            <span>{error}</span>
            <button type="button" onClick={cargarMascotas} className="mascotas-btn-reintentar">
              Reintentar
            </button>
          </div>
        )}

        {/* ── Grilla principal a todo lo ancho ──────────── */}
        {!cargando && !error && (
          <div className="mascotas-grid-full">
            <ListaMascotas
              mascotas={mascotasFiltradas}
              esAdmin={esAdmin}
              onAbrir={setSeleccionada}
              onAdoptar={adoptar}
              onEditar={abrirFormulario}
            />
          </div>
        )}
      </div>

      {/* ── Modal de detalle de mascota ────────────────── */}
      {seleccionada && (
        <ModalMascota
          mascota={seleccionada}
          favorito={favoritos.includes(String(seleccionada.id))}
          onToggleFavorito={toggleFavorito}
          onCerrar={() => setSeleccionada(null)}
          onActualizarMascota={cargarMascotas}
        />
      )}

      {/* ── Solicitud de adopción directa desde la tarjeta ── */}
      {paraAdoptar && (
        <SolicitudAdopcion
          mascota={paraAdoptar}
          alCerrar={() => setParaAdoptar(null)}
          alEnviarExitoso={() => {
            setParaAdoptar(null);
            cargarMascotas();
          }}
        />
      )}

      {/* ── Formulario crear/editar (solo admin) ───────── */}
      {formAbierto && (
        <FormularioMascota
          mascotaAEditar={mascotaAEditar}
          alGuardar={() => {
            cerrarFormulario();
            cargarMascotas();
          }}
          alCancelar={cerrarFormulario}
        />
      )}

      {/* ── Ondas verdes inferiores hacia el footer ────── */}
      <div className="mascotas-ondas-fondo" aria-hidden="true">
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="mascotas-ondas-svg"
          fill="none"
        >
          <defs>
            <linearGradient id="mascotasGradVerde" x1="0%" y1="0%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#4CAF1A" />
              <stop offset="100%" stopColor="#2E8B0E" />
            </linearGradient>
          </defs>
          <path
            d="M 0,80 C 320,80 540,110 720,115 C 940,120 1180,70 1440,35 L 1440,220 L 0,220 Z"
            fill="#E3F2D6"
          />
          <path
            d="M 0,110 C 300,110 520,130 720,135 C 960,140 1180,90 1440,55 L 1440,220 L 0,220 Z"
            fill="#8BD446"
          />
          <path
            d="M 0,140 C 280,140 500,160 720,162 C 980,165 1180,115 1440,80 L 1440,220 L 0,220 Z"
            fill="url(#mascotasGradVerde)"
          />
        </svg>
      </div>
    </div>
  );
}

export default Mascotas;
