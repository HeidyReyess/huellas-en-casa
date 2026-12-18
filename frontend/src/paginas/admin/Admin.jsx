import React, { useState, useEffect, useCallback } from 'react';
import {
  Plus, Trash2, PawPrint, FileText, CheckCircle2, User, ShieldCheck,
  Eye, Pencil, Cat, Dog, Rabbit, Mail,
} from 'lucide-react';
import { llamarApi } from '../../componentes/api';
import FormularioMascota from '../../componentes/FormularioMascota';
import TablaSolicitudes from '../../componentes/TablaSolicitudes';
import TablaMensajes from '../../componentes/TablaMensajes';
import ModalMascota from '../../componentes/ModalMascota';
import perroGato from '../../img/general/gato_perro.png';
import '../../css/Admin.css';

const ICONOS_TIPO = { Perro: Dog, Gato: Cat, Conejo: Rabbit };

function Admin() {
  const [pestanaActiva, setPestanaActiva] = useState('mascotas'); // 'mascotas' | 'solicitudes'

  const [mascotas, setMascotas] = useState([]);
  const [solicitudes, setSolicitudes] = useState([]);
  const [mensajes, setMensajes] = useState([]);

  const [cargandoMascotas, setCargandoMascotas] = useState(false);
  const [cargandoSolicitudes, setCargandoSolicitudes] = useState(false);

  const [modalAbierto, setModalAbierto] = useState(false);
  const [mascotaAEditar, setMascotaAEditar] = useState(null);
  const [mascotaDetalle, setMascotaDetalle] = useState(null);

  const [alerta, setAlerta] = useState('');
  const [error, setError] = useState('');

  const cargarMascotas = useCallback(async () => {
    try {
      setCargandoMascotas(true);
      const data = await llamarApi('/mascotas');
      setMascotas(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Error al cargar mascotas.');
    } finally {
      setCargandoMascotas(false);
    }
  }, []);

  const cargarSolicitudes = useCallback(async () => {
    try {
      setCargandoSolicitudes(true);
      const data = await llamarApi('/solicitudes');
      setSolicitudes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Error al cargar solicitudes.');
    } finally {
      setCargandoSolicitudes(false);
    }
  }, []);

  // Mensajes del formulario de Contacto
  const cargarMensajes = useCallback(async () => {
    try {
      const data = await llamarApi('/mensajes');
      setMensajes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Error al cargar mensajes.');
    }
  }, []);

  useEffect(() => {
    cargarMascotas();
    cargarSolicitudes();
    cargarMensajes();
  }, [cargarMascotas, cargarSolicitudes, cargarMensajes]);

  const mensajesNuevos = mensajes.filter((m) => !m.leido).length;

  const abrirCrear = () => {
    setMascotaAEditar(null);
    setModalAbierto(true);
  };

  const abrirEditar = (mascota) => {
    setMascotaAEditar(mascota);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setMascotaAEditar(null);
  };

  const manejarGuardadoMascota = () => {
    cerrarModal();
    setAlerta('Mascota guardada con éxito.');
    cargarMascotas();
    setTimeout(() => setAlerta(''), 4000);
  };

  const eliminarMascota = async (id, nombre) => {
    if (!window.confirm(`¿Seguro que deseas eliminar a ${nombre}?`)) return;
    setError('');
    setAlerta('');
    try {
      await llamarApi(`/mascotas/${id}`, 'DELETE');
      setAlerta(`Mascota "${nombre}" retirada o eliminada.`);
      cargarMascotas();
      cargarSolicitudes();
      setTimeout(() => setAlerta(''), 4000);
    } catch (err) {
      setError(err.message || 'Error al eliminar mascota.');
    }
  };

  // Tras aprobar o responder solicitud, recargar tanto solicitudes como mascotas
  const manejarActualizacionSolicitud = () => {
    cargarSolicitudes();
    cargarMascotas();
  };

  return (
    <div className="admin-pagina">
      {/* Huellas de fondo */}
      <PawPrint size={44} fill="#D6EBC8" color="#D6EBC8" className="admin-huella admin-huella-1" />
      <PawPrint size={40} fill="#D6EBC8" color="#D6EBC8" className="admin-huella admin-huella-2" />
      <PawPrint size={46} fill="#D6EBC8" color="#D6EBC8" className="admin-huella admin-huella-3" />
      <PawPrint size={42} fill="#D6EBC8" color="#D6EBC8" className="admin-huella admin-huella-4" />

      <div className="admin-contenedor">
        {/* ── Hero ───────────────────────────────────────── */}
        <div className="admin-hero">
          <div className="admin-hero-icono">
            <User size={58} fill="#ffffff" color="#ffffff" />
            <span className="admin-hero-escudo">
              <ShieldCheck size={30} fill="#2E9B1E" color="#ffffff" strokeWidth={2.2} />
            </span>
          </div>

          <div className="admin-hero-texto">
            <h1 className="admin-titulo">
              Panel de Administración <PawPrint size={34} fill="#1B2A4A" color="#1B2A4A" />
            </h1>
            <p className="admin-subtitulo">
              Gestiona el catálogo de mascotas y las solicitudes de adopción de Huellas en Casa.
            </p>
          </div>

          <div className="admin-hero-frase" aria-hidden="true">
            <span>Juntos</span>
            <span>podemos cambiar</span>
            <span>sus vidas</span>
            <svg viewBox="0 0 150 40" fill="none" className="admin-hero-frase-doodle">
              <path d="M 4,30 C 34,22 64,18 96,20" stroke="#2E7D1A" strokeWidth="3.5" strokeLinecap="round" />
              <path
                d="M 122,36 C 112,29 106,23 106,16 C 106,11 110,8 114,8 C 117,8 120,10 122,13 C 124,10 127,8 130,8 C 134,8 138,11 138,16 C 138,23 132,29 122,36 Z"
                stroke="#2E7D1A"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="admin-hero-foto-wrap">
            <img src={perroGato} alt="Perro y gato juntos" className="admin-hero-foto" />
          </div>
        </div>

        {/* ── Pestañas + botón agregar ───────────────────── */}
        <div className="admin-barra-superior">
          <div className="admin-pestanas">
            <button
              type="button"
              className={`admin-pestana-btn ${pestanaActiva === 'mascotas' ? 'activa' : ''}`}
              onClick={() => setPestanaActiva('mascotas')}
            >
              <PawPrint size={26} fill="currentColor" />
              <span>Mascotas ({mascotas.length})</span>
            </button>
            <button
              type="button"
              className={`admin-pestana-btn ${pestanaActiva === 'solicitudes' ? 'activa' : ''}`}
              onClick={() => setPestanaActiva('solicitudes')}
            >
              <FileText size={26} />
              <span>Solicitudes ({solicitudes.length})</span>
            </button>
            <button
              type="button"
              className={`admin-pestana-btn ${pestanaActiva === 'mensajes' ? 'activa' : ''}`}
              onClick={() => setPestanaActiva('mensajes')}
            >
              <Mail size={26} />
              <span>Mensajes ({mensajes.length})</span>
              {mensajesNuevos > 0 && <span className="admin-pestana-nuevos">{mensajesNuevos}</span>}
            </button>
          </div>

          {pestanaActiva === 'mascotas' && (
            <button type="button" className="admin-btn-agregar" onClick={abrirCrear}>
              <Plus size={28} strokeWidth={3} />
              <span>Agregar Mascota</span>
            </button>
          )}
        </div>

        {alerta && (
          <div className="admin-alerta-exito">
            <CheckCircle2 size={18} />
            <span>{alerta}</span>
          </div>
        )}

        {error && <div className="admin-alerta-error">{error}</div>}

        {/* ── PESTAÑA: MASCOTAS ──────────────────────────── */}
        {pestanaActiva === 'mascotas' && (
          <div className="admin-seccion">
            <div className="admin-seccion-titulo">
              <PawPrint size={36} fill="#1B2A4A" color="#1B2A4A" />
              <h2>Catálogo de Mascotas</h2>
              <span className="admin-seccion-linea" />
            </div>

            {cargandoMascotas ? (
              <div className="admin-cargando">Cargando mascotas... 🐾</div>
            ) : mascotas.length === 0 ? (
              <div className="admin-vacio">No hay mascotas registradas en el catálogo.</div>
            ) : (
              <div className="admin-mascotas-grid">
                {mascotas.map((m) => {
                  const IconoTipo = ICONOS_TIPO[m.tipo] || PawPrint;
                  return (
                    <div key={m.id} className="admin-mascota-card">
                      <div className="admin-card-img-wrapper">
                        <img
                          src={m.foto || '/img/mascotas/Luna.jpg'}
                          alt={m.nombre}
                          className="admin-card-img"
                        />
                        <span className={`admin-card-badge ${m.disponible ? 'disponible' : 'no-disponible'}`}>
                          <span className="admin-card-badge-punto" />
                          {m.disponible ? 'Disponible' : 'Adoptada'}
                        </span>
                      </div>

                      <div className="admin-card-info">
                        <h3 className="admin-card-nombre">
                          <PawPrint size={26} fill="#1B2A4A" color="#1B2A4A" />
                          {m.nombre}
                        </h3>
                        <p className="admin-card-sub">
                          <IconoTipo size={22} color="#1B2A4A" />
                          <span>{m.tipo === 'Otro' && m.tipoOtro ? m.tipoOtro : m.tipo}</span>
                          {m.raza && (
                            <>
                              <span className="admin-card-sep">|</span>
                              <span>{m.tipo === 'Gato' ? `Raza: ${m.raza}` : m.raza}</span>
                            </>
                          )}
                          {m.edadTexto && (
                            <>
                              <span className="admin-card-sep">|</span>
                              <span>{m.edadTexto}</span>
                            </>
                          )}
                        </p>

                        <div className="admin-card-acciones">
                          <button
                            type="button"
                            className="admin-card-btn-ver"
                            onClick={() => setMascotaDetalle(m)}
                          >
                            <Eye size={20} />
                            <span>Ver Detalles</span>
                          </button>
                          <button
                            type="button"
                            className="admin-card-btn-editar"
                            onClick={() => abrirEditar(m)}
                          >
                            <Pencil size={18} />
                            <span>Editar</span>
                          </button>
                          <button
                            type="button"
                            className="admin-card-btn-eliminar"
                            onClick={() => eliminarMascota(m.id, m.nombre)}
                            aria-label={`Eliminar a ${m.nombre}`}
                          >
                            <Trash2 size={22} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── PESTAÑA: SOLICITUDES ───────────────────────── */}
        {pestanaActiva === 'solicitudes' && (
          <div className="admin-seccion">
            <div className="admin-seccion-titulo">
              <FileText size={34} color="#1B2A4A" />
              <h2>Solicitudes de Adopción</h2>
              <span className="admin-seccion-linea" />
            </div>

            {cargandoSolicitudes ? (
              <div className="admin-cargando">Cargando solicitudes... 🐾</div>
            ) : (
              <TablaSolicitudes
                solicitudes={solicitudes}
                alActualizar={manejarActualizacionSolicitud}
              />
            )}
          </div>
        )}

        {/* ── PESTAÑA: MENSAJES ──────────────────────────── */}
        {pestanaActiva === 'mensajes' && (
          <div className="admin-seccion">
            <div className="admin-seccion-titulo">
              <Mail size={34} color="#1B2A4A" />
              <h2>Mensajes de Contacto</h2>
              <span className="admin-seccion-linea" />
            </div>
            <TablaMensajes mensajes={mensajes} alActualizar={cargarMensajes} />
          </div>
        )}
      </div>

      {/* Olas verdes de abajo */}
      <svg className="admin-olas" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,40 C240,0 480,10 720,40 C960,70 1200,60 1440,20 L1440,110 L0,110 Z" fill="#CDEBB4" />
        <path d="M0,60 C300,30 560,40 820,65 C1060,88 1260,70 1440,50 L1440,110 L0,110 Z" fill="#7ED321" />
        <path d="M0,85 C320,62 620,70 900,88 C1120,100 1300,92 1440,80 L1440,110 L0,110 Z" fill="#4CAF1A" />
      </svg>

      {/* Modal Formulario Mascota */}
      {modalAbierto && (
        <FormularioMascota
          mascotaAEditar={mascotaAEditar}
          alGuardar={manejarGuardadoMascota}
          alCancelar={cerrarModal}
        />
      )}

      {/* Modal Ver Detalles (sin favoritos ni adopción para el admin) */}
      {mascotaDetalle && (
        <ModalMascota
          mascota={mascotaDetalle}
          onCerrar={() => setMascotaDetalle(null)}
        />
      )}
    </div>
  );
}

export default Admin;
