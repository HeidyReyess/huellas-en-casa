import React, { useState } from 'react';
import {
  X, Clock, CheckCircle, CheckCircle2, XCircle, User, Phone, MapPin, Mail,
  MessageCircle, Home, CalendarDays, PawPrint, ClipboardCheck, Bot, RefreshCw, Users, Camera,
} from 'lucide-react';
import { llamarApi } from './api';
import '../css/TablaSolicitudes.css';

const siNo = (valor) => (valor ? 'Sí' : 'No');
const marca = (valor) => (valor ? '✅' : '❌');

const TEXTO_ESTADO = {
  pendiente: 'Pendiente',
  entrevista: 'En entrevista',
  aprobada: 'Aprobada',
  rechazada: 'Rechazada',
};

const TEXTO_RIESGO = { bajo: '🟢 Riesgo bajo', medio: '🟡 Riesgo medio', alto: '🔴 Riesgo alto' };
const TEXTO_RECOMENDACION = { aprobar: 'Aprobar', entrevista: 'Hacer entrevista', rechazar: 'Rechazar' };
const TEXTO_CITA = { entrevista: 'Entrevista', visita: 'Visita al hogar' };
const CITA_VACIA = { tipo: 'entrevista', fecha: '', lugar: '', nota: '' };

// Fecha y hora legibles: "sábado, 20 de diciembre de 2026, 3:00 p. m."
const formatoFecha = (fecha) =>
  new Date(fecha).toLocaleString('es-CO', { dateStyle: 'full', timeStyle: 'short' });

// Fecha en el formato que usa <input type="datetime-local"> (2026-12-20T15:00)
const aInputFecha = (fecha) => {
  const d = new Date(fecha);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

function TablaSolicitudes({ solicitudes, alActualizar }) {
  const [procesandoId, setProcesandoId] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  // Solicitud a la que se le está escribiendo el motivo de rechazo
  const [rechazandoId, setRechazandoId] = useState(null);
  const [motivoRechazo, setMotivoRechazo] = useState('');
  // Solicitud a la que se le está agendando la cita (entrevista o visita)
  const [citandoId, setCitandoId] = useState(null);
  const [cita, setCita] = useState(CITA_VACIA);

  const responderSolicitud = async (id, estado, extra = {}) => {
    setError('');
    setMensaje('');
    try {
      setProcesandoId(id);
      const res = await llamarApi(`/solicitudes/${id}`, 'PUT', { estado, ...extra });
      setMensaje(res.mensaje || 'Solicitud actualizada.');
      setRechazandoId(null);
      setMotivoRechazo('');
      setCitandoId(null);
      setCita(CITA_VACIA);
      if (alActualizar) alActualizar();
    } catch (err) {
      setError(err.message || 'Error al procesar la solicitud.');
    } finally {
      setProcesandoId(null);
    }
  };

  const confirmarRechazo = (id) => {
    if (!motivoRechazo.trim()) {
      setError('Escribe el motivo del rechazo. El adoptante lo verá en "Mis solicitudes".');
      return;
    }
    responderSolicitud(id, 'rechazada', { motivoRechazo: motivoRechazo.trim() });
  };

  // Abre el cuadro de la cita (si ya hay una, la carga para cambiarla)
  const abrirCita = (sol) => {
    setError('');
    setRechazandoId(null);
    setCitandoId(sol.id);
    setCita(
      sol.cita?.fecha
        ? { tipo: sol.cita.tipo, fecha: aInputFecha(sol.cita.fecha), lugar: sol.cita.lugar, nota: sol.cita.nota }
        : CITA_VACIA
    );
  };

  const cambiarCita = (campo, valor) => setCita((c) => ({ ...c, [campo]: valor }));

  const confirmarCita = (id) => {
    if (!cita.fecha) {
      setError('Escribe la fecha y la hora de la cita.');
      return;
    }
    if (new Date(cita.fecha) <= new Date()) {
      setError('La fecha de la cita debe ser futura.');
      return;
    }
    if (!cita.lugar.trim()) {
      setError('Escribe el lugar o la modalidad de la cita.');
      return;
    }
    responderSolicitud(id, 'entrevista', {
      cita: { ...cita, fecha: new Date(cita.fecha).toISOString() },
    });
  };

  const reanalizar = async (id) => {
    setError('');
    setMensaje('');
    try {
      setProcesandoId(id);
      const res = await llamarApi(`/solicitudes/${id}/analizar`, 'POST');
      setMensaje(res.mensaje);
      if (alActualizar) alActualizar();
    } catch (err) {
      setError(err.message || 'No se pudo analizar la solicitud.');
    } finally {
      setProcesandoId(null);
    }
  };

  if (!solicitudes || solicitudes.length === 0) {
    return (
      <div className="tabla-solicitudes-vacia">
        <Clock size={36} color="#B9C7BE" />
        <p>No hay solicitudes de adopción registradas aún.</p>
      </div>
    );
  }

  return (
    <div className="tabla-solicitudes-contenedor">
      {mensaje && <div className="tabla-solicitudes-alerta-exito">{mensaje}</div>}
      {error && <div className="tabla-solicitudes-alerta-error">{error}</div>}

      <div className="solicitudes-lista">
        {solicitudes.map((sol, i) => {
          const enProceso = sol.estado === 'pendiente' || sol.estado === 'entrevista';
          const ia = sol.analisisIA;
          const estaProcesando = procesandoId === sol.id;
          // Número de la solicitud: la más antigua es la #001
          const numero = String(solicitudes.length - i).padStart(3, '0');
          const tipoMascota =
            (sol.mascota?.tipo === 'Otro' && sol.mascota?.tipoOtro) || sol.mascota?.tipo || 'Desconocido';

          return (
            <div key={sol.id} className={`sol-tarjeta sol--${sol.estado}`}>
              {/* Encabezado */}
              <div className="sol-header">
                <PawPrint size={40} fill="#1B2A4A" color="#1B2A4A" />
                <h3 className="sol-titulo">Solicitud de Adopción #{numero}</h3>
                <span className={`sol-badge sol-badge--${sol.estado}`}>
                  {sol.estado === 'pendiente' && <Clock size={22} />}
                  {sol.estado === 'aprobada' && <CheckCircle size={22} />}
                  {sol.estado === 'entrevista' && <Users size={22} />}
                  {sol.estado === 'rechazada' && <XCircle size={22} />}
                  {TEXTO_ESTADO[sol.estado] || sol.estado}
                </span>
              </div>

              <div className="sol-cuerpo">
                {/* Mascota */}
                <div className="sol-mascota">
                  <div className="sol-mascota-foto">
                    {sol.mascota?.foto ? (
                      <img src={sol.mascota.foto} alt={sol.mascota?.nombre} />
                    ) : (
                      <PawPrint size={60} fill="#CFE5C0" color="#CFE5C0" />
                    )}
                  </div>
                  <div className="sol-mascota-info">
                    <h4 className="sol-mascota-nombre">
                      <PawPrint size={26} fill="#1B2A4A" color="#1B2A4A" />
                      {sol.mascota?.nombre || 'Mascota eliminada'}
                    </h4>
                    <span className="sol-mascota-tipo">
                      {tipoMascota} · {sol.mascota?.raza || 'N/A'}
                    </span>
                    <span className="sol-mascota-chip">
                      <PawPrint size={16} fill="#1E6B12" color="#1E6B12" /> Mascota solicitada
                    </span>
                  </div>
                </div>

                {/* Datos */}
                <div className="sol-datos">
                  <h4 className="sol-subtitulo">
                    <User size={26} fill="#1B2A4A" color="#1B2A4A" /> Datos del solicitante
                  </h4>
                  <ul className="sol-lista-datos">
                    <li><User size={20} fill="#1B2A4A" color="#1B2A4A" /> {sol.usuario?.nombre || 'Usuario'}</li>
                    <li><Mail size={20} color="#ffffff" fill="#1B2A4A" /> {sol.usuario?.email || 'Sin correo'}</li>
                    {sol.telefono && <li><Phone size={20} fill="#1B2A4A" color="#1B2A4A" /> {sol.telefono}</li>}
                    {sol.direccion && <li><MapPin size={20} fill="#1B2A4A" color="#ffffff" /> {sol.direccion}</li>}
                  </ul>

                  {sol.motivo && (
                    <>
                      <h4 className="sol-subtitulo sol-subtitulo--linea">
                        <MessageCircle size={26} fill="#1B2A4A" color="#1B2A4A" /> Motivo de adopción
                      </h4>
                      <p className="sol-motivo">{sol.motivo}</p>
                    </>
                  )}

                  {sol.comentarios && <p className="sol-comentarios">"{sol.comentarios}"</p>}

                  <div className="sol-chips">
                    {sol.tipoVivienda && (
                      <span className="sol-chip"><Home size={18} fill="#1B2A4A" color="#1B2A4A" /> Vivienda: {sol.tipoVivienda}</span>
                    )}
                    <span className="sol-chip">
                      <PawPrint size={18} fill="#1B2A4A" color="#1B2A4A" /> Otras mascotas: {sol.tieneMascotas ? 'Sí' : 'No'}
                    </span>
                    {sol.createdAt && (
                      <span className="sol-chip">
                        <CalendarDays size={18} color="#1B2A4A" /> Fecha: {new Date(sol.createdAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>

                  {/* Lista de chequeo que llenó el adoptante */}
                  {sol.chequeo && sol.chequeo.edad !== undefined && (
                    <div className="sol-chequeo">
                      <h4 className="sol-subtitulo sol-subtitulo--linea">
                        <ClipboardCheck size={26} color="#1B2A4A" /> Lista de chequeo
                        <span className={`sol-chequeo-resumen ${sol.porcentaje < 80 ? 'bajo' : ''}`}>
                          Cumple {sol.requisitosCumplidos}/{sol.requisitosTotal} ({sol.porcentaje}%)
                        </span>
                      </h4>
                      <div className="sol-chequeo-grid">
                        <div className="sol-chequeo-grupo">
                          <strong>👤 Datos</strong>
                          <span>Edad: {sol.chequeo.edad} años</span>
                          {sol.chequeo.ocupacion && <span>Ocupación: {sol.chequeo.ocupacion}</span>}
                        </div>
                        <div className="sol-chequeo-grupo">
                          <strong>🏠 Vivienda</strong>
                          <span>{sol.chequeo.tenencia}{sol.chequeo.tenencia === 'Arrendada' && (sol.chequeo.permisoArrendador ? ' (con permiso)' : ' (sin permiso)')}</span>
                          <span>Patio: {siNo(sol.chequeo.tienePatio)} · Niños: {siNo(sol.chequeo.hayNinos)}</span>
                          {sol.chequeo.personasEnCasa && <span>Personas en casa: {sol.chequeo.personasEnCasa}</span>}
                        </div>
                        <div className="sol-chequeo-grupo">
                          <strong>⏰ Tiempo</strong>
                          <span>Horas para ella: {sol.chequeo.horasDisponibles} al día</span>
                          <span>Horas sola: {sol.chequeo.horasSola} al día</span>
                          {sol.chequeo.cuidadorViajes && <span>Si viaja: {sol.chequeo.cuidadorViajes}</span>}
                        </div>
                        <div className="sol-chequeo-grupo">
                          <strong>💰 Economía</strong>
                          {sol.chequeo.presupuesto && <span>Gasto al mes: {sol.chequeo.presupuesto}</span>}
                          <span>Paga veterinario: {siNo(sol.chequeo.puedePagarVeterinario)}</span>
                        </div>
                        <div className="sol-chequeo-grupo">
                          <strong>🐾 Experiencia</strong>
                          {sol.tieneMascotas && sol.chequeo.cualesMascotas && (
                            <span>Tiene: {sol.chequeo.cualesMascotas} (vacunadas: {siNo(sol.chequeo.mascotasVacunadas)})</span>
                          )}
                          <span>{sol.chequeo.experienciaPrevia || 'Sin experiencia previa registrada'}</span>
                        </div>
                        <div className="sol-chequeo-grupo">
                          <strong>✅ Compromisos</strong>
                          <span>{marca(sol.chequeo.todosDeAcuerdo)} Todos en casa de acuerdo</span>
                          <span>{marca(sol.chequeo.espacioAdecuado)} Espacio adecuado</span>
                          <span>{marca(sol.chequeo.compromisoVacunar)} Vacunar y desparasitar</span>
                          <span>{marca(sol.chequeo.compromisoEsterilizar)} Esterilizar</span>
                          <span>{marca(sol.chequeo.compromisoNoAbandonar)} No abandonar</span>
                          <span>{marca(sol.chequeo.compromisoSeguimiento)} Visitas de seguimiento</span>
                          <span>{marca(sol.chequeo.compromisoAvisar)} Avisar a la fundación</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Foto del espacio que subió el adoptante */}
                  {sol.fotoEspacio && (
                    <div className="sol-foto-espacio">
                      <h4 className="sol-subtitulo sol-subtitulo--linea">
                        <Camera size={26} color="#1B2A4A" /> Foto del espacio
                      </h4>
                      <a href={sol.fotoEspacio} target="_blank" rel="noreferrer">
                        <img src={sol.fotoEspacio} alt="Espacio donde vivirá la mascota" />
                      </a>
                    </div>
                  )}

                  {/* Cita agendada por el admin */}
                  {sol.cita?.fecha && (
                    <div className="sol-cita-info">
                      <strong><CalendarDays size={20} /> {TEXTO_CITA[sol.cita.tipo] || 'Cita'}:</strong>
                      <span>{formatoFecha(sol.cita.fecha)}</span>
                      <span>📍 {sol.cita.lugar}</span>
                      {sol.cita.nota && <span>📝 {sol.cita.nota}</span>}
                    </div>
                  )}

                  {/* Motivo del rechazo (lo escribió el admin) */}
                  {sol.estado === 'rechazada' && sol.motivoRechazo && (
                    <p className="sol-motivo-rechazo"><strong>Motivo del rechazo:</strong> {sol.motivoRechazo}</p>
                  )}
                </div>
              </div>

              {/* Análisis de la IA (DeepSeek): apoya al admin, no decide */}
              {ia && ia.estado && (
                <div className={`sol-ia sol-ia--${ia.estado === 'listo' ? ia.riesgo : 'nd'}`}>
                  <div className="sol-ia-header">
                    <Bot size={28} />
                    <h4>Análisis con IA</h4>
                    {ia.estado === 'listo' && (
                      <>
                        <span className="sol-ia-puntaje">{ia.puntaje}/100</span>
                        <span className="sol-ia-riesgo">{TEXTO_RIESGO[ia.riesgo]}</span>
                      </>
                    )}
                    {enProceso && (
                      <button
                        type="button"
                        className="sol-ia-btn"
                        onClick={() => reanalizar(sol.id)}
                        disabled={estaProcesando}
                      >
                        <RefreshCw size={16} /> {estaProcesando ? 'Analizando...' : 'Volver a analizar'}
                      </button>
                    )}
                  </div>

                  {ia.estado === 'listo' ? (
                    <div className="sol-ia-cuerpo">
                      <p className="sol-ia-resumen">{ia.resumen}</p>
                      {ia.compatibilidad && (
                        <p><strong>🐾 Compatibilidad con {sol.mascota?.nombre}:</strong> {ia.compatibilidad}</p>
                      )}
                      <div>
                        <strong>⚠️ Contradicciones:</strong>
                        {ia.contradicciones?.length > 0 ? (
                          <ul>{ia.contradicciones.map((c) => <li key={c}>{c}</li>)}</ul>
                        ) : (
                          <span> no se encontraron.</span>
                        )}
                      </div>
                      {ia.preguntasEntrevista?.length > 0 && (
                        <div>
                          <strong>❓ Preguntas para la entrevista:</strong>
                          <ul>{ia.preguntasEntrevista.map((q) => <li key={q}>{q}</li>)}</ul>
                        </div>
                      )}
                      <p className="sol-ia-recomendacion">
                        Recomendación de la IA: <strong>{TEXTO_RECOMENDACION[ia.recomendacion] || ia.recomendacion}</strong>
                        <span> · La decisión final es del administrador.</span>
                      </p>
                    </div>
                  ) : (
                    <p className="sol-ia-nd">Análisis no disponible: {ia.error || 'la IA no respondió.'}</p>
                  )}
                </div>
              )}

              {/* Cuadro para escribir el motivo del rechazo */}
              {enProceso && rechazandoId === sol.id && (
                <div className="sol-rechazo-cuadro">
                  <label>Motivo del rechazo (el adoptante lo verá):</label>
                  <textarea
                    rows={3}
                    value={motivoRechazo}
                    onChange={(e) => setMotivoRechazo(e.target.value)}
                    placeholder="Ej. La mascota pasaría muchas horas sola y no hay quién la cuide."
                  />
                  <div className="sol-rechazo-botones">
                    <button type="button" className="sol-btn-cancelar" onClick={() => { setRechazandoId(null); setMotivoRechazo(''); }}>
                      Cancelar
                    </button>
                    <button type="button" className="sol-btn-confirmar" onClick={() => confirmarRechazo(sol.id)} disabled={estaProcesando}>
                      {estaProcesando ? 'Rechazando...' : 'Confirmar rechazo'}
                    </button>
                  </div>
                </div>
              )}

              {/* Cuadro para agendar la cita (entrevista o visita) */}
              {enProceso && citandoId === sol.id && (
                <div className="sol-cita-cuadro">
                  <label>{sol.cita?.fecha ? 'Cambiar la cita' : 'Agendar cita'} (el adoptante la verá):</label>
                  <div className="sol-cita-tipos">
                    {Object.keys(TEXTO_CITA).map((tipo) => (
                      <button
                        type="button"
                        key={tipo}
                        className={`sol-cita-tipo ${cita.tipo === tipo ? 'activo' : ''}`}
                        onClick={() => cambiarCita('tipo', tipo)}
                      >
                        {tipo === 'entrevista' ? '💬' : '🏠'} {TEXTO_CITA[tipo]}
                      </button>
                    ))}
                  </div>
                  <div className="sol-cita-campos">
                    <div className="sol-cita-campo">
                      <span>Fecha y hora *</span>
                      <input
                        type="datetime-local"
                        value={cita.fecha}
                        min={aInputFecha(new Date())}
                        onChange={(e) => cambiarCita('fecha', e.target.value)}
                      />
                    </div>
                    <div className="sol-cita-campo">
                      <span>Lugar o modalidad *</span>
                      <input
                        type="text"
                        value={cita.lugar}
                        maxLength={200}
                        onChange={(e) => cambiarCita('lugar', e.target.value)}
                        placeholder={cita.tipo === 'visita' ? 'Ej. En tu hogar' : 'Ej. Videollamada o sede de la fundación'}
                      />
                    </div>
                  </div>
                  <div className="sol-cita-campo">
                    <span>Nota (opcional)</span>
                    <textarea
                      rows={2}
                      value={cita.nota}
                      maxLength={500}
                      onChange={(e) => cambiarCita('nota', e.target.value)}
                      placeholder="Ej. Ten a la mano tu cédula. Te llamaremos un día antes para confirmar."
                    />
                  </div>
                  <div className="sol-rechazo-botones">
                    <button type="button" className="sol-btn-cancelar" onClick={() => { setCitandoId(null); setCita(CITA_VACIA); }}>
                      Cancelar
                    </button>
                    <button type="button" className="sol-btn-confirmar-cita" onClick={() => confirmarCita(sol.id)} disabled={estaProcesando}>
                      {estaProcesando ? 'Guardando...' : 'Guardar cita'}
                    </button>
                  </div>
                </div>
              )}

              {enProceso && rechazandoId !== sol.id && citandoId !== sol.id && (
                <div className="sol-acciones sol-acciones--tres">
                  <button
                    type="button"
                    className="sol-btn-aprobar"
                    onClick={() => responderSolicitud(sol.id, 'aprobada')}
                    disabled={estaProcesando}
                  >
                    <CheckCircle2 size={28} fill="#ffffff" color="#2E8B0E" />
                    <span>{estaProcesando ? 'Procesando...' : 'Aprobar Adopción'}</span>
                  </button>
                  <button
                    type="button"
                    className="sol-btn-entrevista"
                    onClick={() => abrirCita(sol)}
                    disabled={estaProcesando}
                  >
                    <Users size={26} />
                    <span>{sol.estado === 'entrevista' ? 'Cambiar cita' : 'Entrevista'}</span>
                  </button>
                  <button
                    type="button"
                    className="sol-btn-rechazar"
                    onClick={() => { setRechazandoId(sol.id); setMotivoRechazo(''); setError(''); setCitandoId(null); }}
                    disabled={estaProcesando}
                  >
                    <X size={28} strokeWidth={3} />
                    <span>Rechazar</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TablaSolicitudes;
