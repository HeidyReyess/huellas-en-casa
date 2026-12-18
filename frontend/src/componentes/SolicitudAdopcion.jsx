import React, { useState } from 'react';
import {
  X, Send, Heart, User, Home, Clock, Wallet, PawPrint, ShieldCheck, MessageCircle,
  Camera, ImagePlus, Trash2,
} from 'lucide-react';
import { llamarApi, subirImagen } from './api';
import '../css/SolicitudAdopcion.css';

// Casillas de compromiso
const COMPROMISOS = [
  { campo: 'compromisoVacunar', texto: 'Me comprometo a vacunarla y desparasitarla' },
  { campo: 'compromisoEsterilizar', texto: 'Me comprometo a esterilizarla' },
  { campo: 'compromisoNoAbandonar', texto: 'No la abandonaré ni la regalaré' },
  { campo: 'compromisoSeguimiento', texto: 'Acepto visitas de seguimiento de la fundación' },
  { campo: 'compromisoAvisar', texto: 'Avisaré a la fundación si ya no puedo cuidarla' },
];

const CHEQUEO_INICIAL = {
  edad: '',
  ocupacion: '',
  tenencia: '',
  permisoArrendador: false,
  tienePatio: false,
  espacioAdecuado: false,
  personasEnCasa: '',
  hayNinos: false,
  todosDeAcuerdo: false,
  horasDisponibles: '',
  horasSola: '',
  cuidadorViajes: '',
  presupuesto: '',
  puedePagarVeterinario: false,
  cualesMascotas: '',
  mascotasVacunadas: false,
  experienciaPrevia: '',
  compromisoVacunar: false,
  compromisoEsterilizar: false,
  compromisoNoAbandonar: false,
  compromisoSeguimiento: false,
  compromisoAvisar: false,
};

function SolicitudAdopcion({ mascota, alCerrar, alEnviarExitoso }) {
  const [motivo, setMotivo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');
  const [tipoVivienda, setTipoVivienda] = useState('Casa');
  const [tieneMascotas, setTieneMascotas] = useState(false);
  const [comentarios, setComentarios] = useState('');
  const [chequeo, setChequeo] = useState(CHEQUEO_INICIAL);

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [exito, setExito] = useState(false);
  // Foto del espacio donde vivirá la mascota
  const [fotoEspacio, setFotoEspacio] = useState('');
  const [subiendoFoto, setSubiendoFoto] = useState(false);

  const cambiar = (campo, valor) => setChequeo((c) => ({ ...c, [campo]: valor }));

  const elegirFoto = async (e) => {
    const archivo = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!archivo) return;
    setError('');
    try {
      setSubiendoFoto(true);
      const ruta = await subirImagen(archivo);
      setFotoEspacio(ruta);
    } catch (err) {
      setError(err.message || 'No se pudo subir la foto.');
    } finally {
      setSubiendoFoto(false);
    }
  };

  const manejarEnvio = async () => {
    setError('');

    if (!telefono.trim() || !direccion.trim() || !motivo.trim()) {
      setError('Completa los campos obligatorios: teléfono, dirección y motivo.');
      return;
    }

    if (chequeo.edad === '' || chequeo.tenencia === '' || chequeo.horasDisponibles === '' || chequeo.horasSola === '') {
      setError('Completa los campos obligatorios: edad, tipo de vivienda (propia/arrendada) y las horas.');
      return;
    }

    try {
      setCargando(true);
      await llamarApi('/solicitudes', 'POST', {
        mascotaId: mascota.id,
        motivo: motivo.trim(),
        telefono: telefono.trim(),
        direccion: direccion.trim(),
        tipoVivienda,
        tieneMascotas,
        comentarios: comentarios.trim(),
        fotoEspacio,
        chequeo: {
          ...chequeo,
          edad: Number(chequeo.edad),
          personasEnCasa: chequeo.personasEnCasa === '' ? undefined : Number(chequeo.personasEnCasa),
          horasDisponibles: Number(chequeo.horasDisponibles),
          horasSola: Number(chequeo.horasSola),
        },
      });

      setExito(true);
      setTimeout(() => {
        if (alEnviarExitoso) alEnviarExitoso();
        if (alCerrar) alCerrar();
      }, 2500);
    } catch (err) {
      setError(err.message || 'Error al enviar la solicitud.');
    } finally {
      setCargando(false);
    }
  };

  // Botones Sí / No reutilizables
  const siNo = (valor, alCambiar) => (
    <div className="modal-checkbox-opciones">
      <button type="button" className={`modal-chip-btn ${valor ? 'activo' : ''}`} onClick={() => alCambiar(true)}>
        Sí
      </button>
      <button type="button" className={`modal-chip-btn ${!valor ? 'activo' : ''}`} onClick={() => alCambiar(false)}>
        No
      </button>
    </div>
  );

  // Casilla de verificación reutilizable
  const casilla = (campo, texto) => (
    <label className={`sa-casilla ${chequeo[campo] ? 'marcada' : ''}`}>
      <input type="checkbox" checked={chequeo[campo]} onChange={(e) => cambiar(campo, e.target.checked)} />
      <span>{texto}</span>
    </label>
  );

  return (
    <div className="modal-adopcion-overlay">
      <div className="modal-adopcion-contenedor">
        <div className="modal-adopcion-encabezado">
          <div className="modal-adopcion-titulo-bloque">
            <Heart size={22} color="#E1614F" />
            <h3>Adoptar a {mascota.nombre} 🐾</h3>
          </div>
          <button type="button" className="modal-adopcion-btn-cerrar" onClick={alCerrar} aria-label="Cerrar modal">
            <X size={20} />
          </button>
        </div>

        {exito ? (
          <div className="modal-adopcion-exito">
            <span className="exito-pata">🐾</span>
            <h4>¡Solicitud enviada con éxito!</h4>
            <p>El equipo revisará tu solicitud y te contactará pronto. ♡</p>
            <p>Puedes ver en qué va en <strong>Mis solicitudes</strong>.</p>
          </div>
        ) : (
          <div className="modal-adopcion-cuerpo">
            <p className="modal-adopcion-descripcion">
              📋 Completa la <strong>lista de chequeo</strong>. Así sabemos si puedes darle un hogar responsable a {mascota.nombre}.
              Los campos con * son obligatorios.
            </p>

            {/* 1. Datos personales */}
            <div className="sa-seccion">
              <h4 className="sa-seccion-titulo"><User size={18} /> 1. Datos personales</h4>
              <div className="modal-adopcion-fila">
                <div className="modal-adopcion-campo">
                  <label className="modal-label">Edad *</label>
                  <input type="number" min="0" placeholder="Ej. 25" value={chequeo.edad}
                    onChange={(e) => cambiar('edad', e.target.value)} className="modal-input" />
                </div>
                <div className="modal-adopcion-campo">
                  <label className="modal-label">Ocupación</label>
                  <select value={chequeo.ocupacion} onChange={(e) => cambiar('ocupacion', e.target.value)} className="modal-select">
                    <option value="">Selecciona...</option>
                    <option value="Estudiante">Estudiante</option>
                    <option value="Empleado">Empleado</option>
                    <option value="Independiente">Independiente</option>
                    <option value="Desempleado">Desempleado</option>
                    <option value="Pensionado">Pensionado</option>
                  </select>
                </div>
              </div>
              <div className="modal-adopcion-fila">
                <div className="modal-adopcion-campo">
                  <label className="modal-label">Teléfono *</label>
                  <input type="tel" placeholder="Ej. 3123456789" value={telefono}
                    onChange={(e) => setTelefono(e.target.value)} className="modal-input" />
                </div>
                <div className="modal-adopcion-campo">
                  <label className="modal-label">Dirección y ciudad *</label>
                  <input type="text" placeholder="Ej. Calle 10 # 5-20, Neiva" value={direccion}
                    onChange={(e) => setDireccion(e.target.value)} className="modal-input" />
                </div>
              </div>
            </div>

            {/* 2. Vivienda */}
            <div className="sa-seccion">
              <h4 className="sa-seccion-titulo"><Home size={18} /> 2. Vivienda</h4>
              <div className="modal-adopcion-fila">
                <div className="modal-adopcion-campo">
                  <label className="modal-label">Tipo de vivienda</label>
                  <select value={tipoVivienda} onChange={(e) => setTipoVivienda(e.target.value)} className="modal-select">
                    <option value="Casa">Casa</option>
                    <option value="Apartamento">Apartamento</option>
                    <option value="Finca">Finca / Campo</option>
                  </select>
                </div>
                <div className="modal-adopcion-campo">
                  <label className="modal-label">La vivienda es *</label>
                  <select value={chequeo.tenencia} onChange={(e) => cambiar('tenencia', e.target.value)} className="modal-select">
                    <option value="">Selecciona...</option>
                    <option value="Propia">Propia</option>
                    <option value="Arrendada">Arrendada</option>
                    <option value="Familiar">Familiar</option>
                  </select>
                </div>
              </div>
              {chequeo.tenencia === 'Arrendada' && casilla('permisoArrendador', 'El arrendador permite tener mascotas')}
              <div className="modal-adopcion-fila">
                <div className="modal-adopcion-campo">
                  <label className="modal-label">¿Tiene patio o zona verde?</label>
                  {siNo(chequeo.tienePatio, (v) => cambiar('tienePatio', v))}
                </div>
                <div className="modal-adopcion-campo">
                  <label className="modal-label">¿Hay niños en casa?</label>
                  {siNo(chequeo.hayNinos, (v) => cambiar('hayNinos', v))}
                </div>
              </div>
              <div className="modal-adopcion-campo">
                <label className="modal-label">¿Cuántas personas viven en la casa?</label>
                <input type="number" min="1" placeholder="Ej. 3" value={chequeo.personasEnCasa}
                  onChange={(e) => cambiar('personasEnCasa', e.target.value)} className="modal-input sa-input-corto" />
              </div>
              {casilla('espacioAdecuado', 'Tengo espacio adecuado para la mascota')}
              {casilla('todosDeAcuerdo', 'Todos en mi casa están de acuerdo con la adopción')}
            </div>

            {/* 3. Tiempo */}
            <div className="sa-seccion">
              <h4 className="sa-seccion-titulo"><Clock size={18} /> 3. Tiempo</h4>
              <div className="modal-adopcion-fila">
                <div className="modal-adopcion-campo">
                  <label className="modal-label">Horas al día que tienes para ella *</label>
                  <input type="number" min="0" max="24" placeholder="Mínimo 2" value={chequeo.horasDisponibles}
                    onChange={(e) => cambiar('horasDisponibles', e.target.value)} className="modal-input" />
                </div>
                <div className="modal-adopcion-campo">
                  <label className="modal-label">Horas al día que estaría sola *</label>
                  <input type="number" min="0" max="24" placeholder="Máximo 8" value={chequeo.horasSola}
                    onChange={(e) => cambiar('horasSola', e.target.value)} className="modal-input" />
                </div>
              </div>
              <div className="modal-adopcion-campo">
                <label className="modal-label">¿Quién la cuida si viajas?</label>
                <input type="text" placeholder="Ej. Mi mamá / una guardería" value={chequeo.cuidadorViajes}
                  onChange={(e) => cambiar('cuidadorViajes', e.target.value)} className="modal-input" />
              </div>
            </div>

            {/* 4. Economía */}
            <div className="sa-seccion">
              <h4 className="sa-seccion-titulo"><Wallet size={18} /> 4. Economía</h4>
              <div className="modal-adopcion-campo">
                <label className="modal-label">¿Cuánto puedes gastar al mes en la mascota?</label>
                <select value={chequeo.presupuesto} onChange={(e) => cambiar('presupuesto', e.target.value)} className="modal-select">
                  <option value="">Selecciona...</option>
                  <option value="Menos de $100.000">Menos de $100.000</option>
                  <option value="$100.000 - $200.000">$100.000 - $200.000</option>
                  <option value="Más de $200.000">Más de $200.000</option>
                </select>
              </div>
              {casilla('puedePagarVeterinario', 'Puedo pagar el veterinario si se enferma')}
            </div>

            {/* 5. Experiencia */}
            <div className="sa-seccion">
              <h4 className="sa-seccion-titulo"><PawPrint size={18} /> 5. Experiencia</h4>
              <div className="modal-adopcion-campo">
                <label className="modal-label">¿Tienes otras mascotas?</label>
                {siNo(tieneMascotas, setTieneMascotas)}
              </div>
              {tieneMascotas && (
                <div className="modal-adopcion-fila">
                  <div className="modal-adopcion-campo">
                    <label className="modal-label">¿Cuáles?</label>
                    <input type="text" placeholder="Ej. 1 perro y 1 gato" value={chequeo.cualesMascotas}
                      onChange={(e) => cambiar('cualesMascotas', e.target.value)} className="modal-input" />
                  </div>
                  <div className="modal-adopcion-campo">
                    <label className="modal-label">¿Están vacunadas?</label>
                    {siNo(chequeo.mascotasVacunadas, (v) => cambiar('mascotasVacunadas', v))}
                  </div>
                </div>
              )}
              <div className="modal-adopcion-campo">
                <label className="modal-label">¿Has tenido mascotas antes? ¿Qué pasó con ellas?</label>
                <input type="text" placeholder="Ej. Tuve un perro 10 años, murió de viejito" value={chequeo.experienciaPrevia}
                  onChange={(e) => cambiar('experienciaPrevia', e.target.value)} className="modal-input" />
              </div>
            </div>

            {/* 6. Compromisos */}
            <div className="sa-seccion">
              <h4 className="sa-seccion-titulo"><ShieldCheck size={18} /> 6. Compromisos</h4>
              {COMPROMISOS.map((comp) => (
                <React.Fragment key={comp.campo}>{casilla(comp.campo, comp.texto)}</React.Fragment>
              ))}
            </div>

            {/* 7. Motivo */}
            <div className="sa-seccion">
              <h4 className="sa-seccion-titulo"><MessageCircle size={18} /> 7. Motivo</h4>
              <div className="modal-adopcion-campo">
                <label className="modal-label">¿Por qué quieres adoptar a {mascota.nombre}? *</label>
                <textarea rows={3} placeholder="Cuéntanos sobre ti y el hogar que le darás..." value={motivo}
                  onChange={(e) => setMotivo(e.target.value)} className="modal-textarea" />
              </div>
              <div className="modal-adopcion-campo">
                <label className="modal-label">Comentarios adicionales</label>
                <input type="text" placeholder="Cualquier otro detalle" value={comentarios}
                  onChange={(e) => setComentarios(e.target.value)} className="modal-input" />
              </div>
            </div>

            {/* 8. Foto del espacio */}
            <div className="sa-seccion">
              <h4 className="sa-seccion-titulo"><Camera size={18} /> 8. Foto del espacio</h4>
              <p className="sa-ayuda">
                Sube una foto del lugar donde vivirá {mascota.nombre} (patio, sala, habitación...). Nos ayuda a conocer tu hogar.
              </p>
              {fotoEspacio ? (
                <div className="sa-foto">
                  <img src={fotoEspacio} alt="Espacio donde vivirá la mascota" />
                  <button type="button" className="sa-foto-quitar" onClick={() => setFotoEspacio('')}>
                    <Trash2 size={16} /> Quitar
                  </button>
                </div>
              ) : (
                <label className="sa-foto-vacia">
                  <input type="file" accept="image/*" onChange={elegirFoto} hidden />
                  <ImagePlus size={30} />
                  <span>{subiendoFoto ? 'Subiendo foto...' : 'Elegir foto'}</span>
                </label>
              )}
            </div>

            <p className="sa-nota-revision">
              🔎 Tu solicitud será revisada por el equipo de la fundación. Responde con sinceridad: podemos pedirte una
              entrevista o una visita.
            </p>

            {error && <div className="modal-adopcion-alerta-error">{error}</div>}

            <div className="modal-adopcion-acciones">
              <button type="button" className="modal-btn-cancelar" onClick={alCerrar} disabled={cargando}>
                Cancelar
              </button>
              <button type="button" className="modal-btn-enviar" onClick={manejarEnvio} disabled={cargando || subiendoFoto}>
                <Send size={16} />
                <span>{cargando ? 'Enviando y analizando...' : 'Enviar Solicitud'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SolicitudAdopcion;
