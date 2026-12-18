import React, { useState } from 'react';
import { X, Save, PawPrint, Info, Cake, Image, Heart, Check, Plus, Upload, Trash2 } from 'lucide-react';
import { llamarApi, subirImagen } from './api';
import '../css/FormularioMascota.css';

// Características más comunes (se marcan con un clic)
const CARACTERISTICAS_BASE = ['Tranquila', 'Activa', 'Sociable', 'Juguetona', 'Cariñosa', 'Ideal apartamento'];

function FormularioMascota({ mascotaAEditar, alGuardar, alCancelar }) {
  const esEdicion = Boolean(mascotaAEditar && mascotaAEditar.id);

  const [nombre, setNombre] = useState(mascotaAEditar?.nombre || '');
  const [tipo, setTipo] = useState(mascotaAEditar?.tipo || 'Perro');
  const [tipoOtro, setTipoOtro] = useState(mascotaAEditar?.tipoOtro || '');
  const [raza, setRaza] = useState(mascotaAEditar?.raza || '');
  const [sexo, setSexo] = useState(mascotaAEditar?.sexo || 'Macho');
  const [edadCategoria, setEdadCategoria] = useState(mascotaAEditar?.edadCategoria || 'Adulto');
  const [edadTexto, setEdadTexto] = useState(mascotaAEditar?.edadTexto || '');
  const [tamano, setTamano] = useState(mascotaAEditar?.tamano || 'Mediano');
  const [foto, setFoto] = useState(mascotaAEditar?.foto || '');
  // Galería: mínimo 3 espacios (Imagen 2, 3 y 4)
  const [fotosGaleria, setFotosGaleria] = useState(() => {
    const lista = Array.isArray(mascotaAEditar?.fotos) ? [...mascotaAEditar.fotos] : [];
    while (lista.length < 3) lista.push('');
    return lista;
  });

  const cambiarFotoGaleria = (indice, valor) => {
    setFotosGaleria((anterior) => {
      const copia = [...anterior];
      copia[indice] = valor;
      return copia;
    });
  };

  // i = 0 es la principal; 1, 2, 3 son la galería
  const ponerFoto = (i, ruta) => {
    if (i === 0) setFoto(ruta);
    else cambiarFotoGaleria(i - 1, ruta);
  };

  const [subiendo, setSubiendo] = useState(null); // índice de la imagen que se está subiendo

  const manejarArchivo = async (i, e) => {
    const archivo = e.target.files && e.target.files[0];
    e.target.value = ''; // permite volver a elegir el mismo archivo
    if (!archivo) return;

    setError('');
    try {
      setSubiendo(i);
      const ruta = await subirImagen(archivo);
      ponerFoto(i, ruta);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubiendo(null);
    }
  };
  const [caracteristicas, setCaracteristicas] = useState(
    Array.isArray(mascotaAEditar?.caracteristicas) ? mascotaAEditar.caracteristicas : []
  );
  const [nuevaCaracteristica, setNuevaCaracteristica] = useState('');
  const [descripcion, setDescripcion] = useState(mascotaAEditar?.descripcion || '');
  const [disponible, setDisponible] = useState(
    mascotaAEditar?.disponible !== undefined ? mascotaAEditar.disponible : true
  );

  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  // Las comunes + las que ya tenga la mascota
  const opcionesCaracteristicas = [...new Set([...CARACTERISTICAS_BASE, ...caracteristicas])];

  const alternarCaracteristica = (c) => {
    if (caracteristicas.includes(c)) {
      setCaracteristicas(caracteristicas.filter((x) => x !== c));
    } else {
      setCaracteristicas([...caracteristicas, c]);
    }
  };

  const agregarCaracteristica = () => {
    const c = nuevaCaracteristica.trim();
    if (c && !caracteristicas.includes(c)) {
      setCaracteristicas([...caracteristicas, c]);
    }
    setNuevaCaracteristica('');
  };

  const manejarGuardar = async () => {
    setError('');

    if (!nombre.trim() || !raza.trim() || !edadTexto.trim() || !descripcion.trim()) {
      setError('Completa los campos obligatorios: nombre, raza, edad y descripción.');
      return;
    }

    if (tipo === 'Otro' && !tipoOtro.trim()) {
      setError('Escribe qué animal es (por ejemplo: Hámster, Tortuga, Loro).');
      return;
    }

    const fotos = fotosGaleria
      .map((f) => f.trim())
      .filter((f) => f.length > 0);

    // Ciudad y color no se envían: el backend conserva los que ya tiene
    const datosMascota = {
      nombre: nombre.trim(),
      tipo,
      tipoOtro: tipo === 'Otro' ? tipoOtro.trim() : '',
      raza: raza.trim(),
      sexo,
      edadCategoria,
      edadTexto: edadTexto.trim(),
      tamano,
      descripcion: descripcion.trim(),
      foto: foto.trim(),
      fotos,
      caracteristicas,
      disponible
    };

    try {
      setCargando(true);
      if (esEdicion) {
        await llamarApi(`/mascotas/${mascotaAEditar.id}`, 'PUT', datosMascota);
      } else {
        await llamarApi('/mascotas', 'POST', datosMascota);
      }
      if (alGuardar) alGuardar();
    } catch (err) {
      setError(err.message || 'Error al guardar los datos de la mascota.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="fm-overlay">
      <div className="fm-contenedor">
        {/* Encabezado */}
        <div className="fm-header">
          <div className="fm-header-icono">
            <PawPrint size={26} fill="#ffffff" color="#ffffff" />
          </div>
          <div className="fm-header-textos">
            <h2>{esEdicion ? `Editar a ${mascotaAEditar.nombre}` : 'Nueva Mascota'}</h2>
            <p>Los campos con * son obligatorios</p>
          </div>
          <button type="button" className="fm-btn-cerrar" onClick={alCancelar} aria-label="Cerrar">
            <X size={22} />
          </button>
        </div>

        <div className="fm-cuerpo">
          {error && <div className="fm-error">{error}</div>}

          {/* 1. Datos básicos */}
          <section className="fm-seccion">
            <h3 className="fm-seccion-titulo"><Info size={18} /> Datos básicos</h3>
            <div className="fm-grid-2">
              <div className="fm-campo">
                <label>Nombre *</label>
                <input type="text" placeholder="Ej. Toby" value={nombre} onChange={(e) => setNombre(e.target.value)} />
              </div>
              <div className="fm-campo">
                <label>Raza *</label>
                <input type="text" placeholder="Ej. Mestizo, Criollo" value={raza} onChange={(e) => setRaza(e.target.value)} />
              </div>
              <div className="fm-campo">
                <label>Tipo</label>
                <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                  <option value="Perro">Perro</option>
                  <option value="Gato">Gato</option>
                  <option value="Conejo">Conejo</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>
              <div className="fm-campo">
                <label>Sexo</label>
                <div className="fm-opciones">
                  {['Macho', 'Hembra'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`fm-opcion ${sexo === s ? 'activa' : ''}`}
                      onClick={() => setSexo(s)}
                    >
                      {s === 'Macho' ? '♂' : '♀'} {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {tipo === 'Otro' && (
              <div className="fm-campo fm-campo-otro">
                <label>¿Qué animal es? *</label>
                <input
                  type="text"
                  placeholder="Ej. Hámster, Tortuga, Loro"
                  value={tipoOtro}
                  onChange={(e) => setTipoOtro(e.target.value)}
                />
              </div>
            )}
          </section>

          {/* 2. Edad y tamaño */}
          <section className="fm-seccion">
            <h3 className="fm-seccion-titulo"><Cake size={18} /> Edad y tamaño</h3>
            <div className="fm-grid-3">
              <div className="fm-campo">
                <label>Edad *</label>
                <input type="text" placeholder="Ej. 4 meses" value={edadTexto} onChange={(e) => setEdadTexto(e.target.value)} />
              </div>
              <div className="fm-campo">
                <label>Etapa</label>
                <select value={edadCategoria} onChange={(e) => setEdadCategoria(e.target.value)}>
                  <option value="Cachorro">Cachorro</option>
                  <option value="Joven">Joven</option>
                  <option value="Adulto">Adulto</option>
                  <option value="Senior">Senior</option>
                </select>
              </div>
              <div className="fm-campo">
                <label>Tamaño</label>
                <select value={tamano} onChange={(e) => setTamano(e.target.value)}>
                  <option value="Pequeño">Pequeño</option>
                  <option value="Mediano">Mediano</option>
                  <option value="Grande">Grande</option>
                </select>
              </div>
            </div>
          </section>

          {/* 3. Fotos */}
          <section className="fm-seccion">
            <h3 className="fm-seccion-titulo"><Image size={18} /> Fotos</h3>
            <p className="fm-ayuda">
              Haz clic en cada recuadro para elegir una foto de tu computador (JPG, PNG o WEBP, máximo 5 MB).
            </p>
            <div className="fm-fotos-grid">
              {[foto, ...fotosGaleria].map((ruta, i) => (
                <div key={i} className={`fm-foto-item ${i === 0 ? 'principal' : ''}`}>
                  <span className="fm-foto-titulo">Imagen {i + 1}</span>

                  {/* Todo el recuadro abre el selector de archivos */}
                  <label className={`fm-foto-preview ${subiendo === i ? 'subiendo' : ''}`}>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      className="fm-input-archivo"
                      onChange={(e) => manejarArchivo(i, e)}
                      disabled={subiendo !== null}
                    />
                    {ruta.trim() ? (
                      <img src={ruta} alt={`Imagen ${i + 1}`} />
                    ) : (
                      <span className="fm-foto-vacia">
                        <Upload size={26} />
                        <span>Elegir foto</span>
                      </span>
                    )}
                    {subiendo === i && <span className="fm-foto-cargando">Subiendo...</span>}
                    {i === 0 && <span className="fm-foto-etiqueta">Principal</span>}
                  </label>

                  {ruta.trim() && (
                    <div className="fm-foto-botones">
                      <label className="fm-foto-btn-cambiar">
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          className="fm-input-archivo"
                          onChange={(e) => manejarArchivo(i, e)}
                          disabled={subiendo !== null}
                        />
                        <Upload size={14} /> Cambiar
                      </label>
                      <button
                        type="button"
                        className="fm-foto-btn-quitar"
                        onClick={() => ponerFoto(i, '')}
                        aria-label={`Quitar imagen ${i + 1}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 4. Sobre la mascota */}
          <section className="fm-seccion">
            <h3 className="fm-seccion-titulo"><Heart size={18} /> Sobre la mascota</h3>

            <div className="fm-campo">
              <label>Características</label>
              <div className="fm-chips">
                {opcionesCaracteristicas.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`fm-chip ${caracteristicas.includes(c) ? 'activa' : ''}`}
                    onClick={() => alternarCaracteristica(c)}
                  >
                    {caracteristicas.includes(c) && <Check size={14} strokeWidth={3} />}
                    {c}
                  </button>
                ))}
              </div>
              <div className="fm-agregar-fila">
                <input
                  type="text"
                  placeholder="Otra característica..."
                  value={nuevaCaracteristica}
                  onChange={(e) => setNuevaCaracteristica(e.target.value)}
                />
                <button type="button" className="fm-btn-agregar" onClick={agregarCaracteristica}>
                  <Plus size={16} strokeWidth={3} /> Agregar
                </button>
              </div>
            </div>

            <div className="fm-campo">
              <label>Descripción *</label>
              <textarea
                rows={3}
                placeholder="Cuéntanos su historia, temperamento y cuidados..."
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
              />
            </div>

            <div className="fm-campo">
              <label>Estado</label>
              <div className="fm-opciones">
                <button
                  type="button"
                  className={`fm-opcion ${disponible ? 'activa' : ''}`}
                  onClick={() => setDisponible(true)}
                >
                  Disponible
                </button>
                <button
                  type="button"
                  className={`fm-opcion fm-opcion-roja ${!disponible ? 'activa' : ''}`}
                  onClick={() => setDisponible(false)}
                >
                  Adoptada
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Botones fijos abajo */}
        <div className="fm-acciones">
          <button type="button" className="fm-btn-cancelar" onClick={alCancelar} disabled={cargando}>
            Cancelar
          </button>
          <button type="button" className="fm-btn-guardar" onClick={manejarGuardar} disabled={cargando}>
            <Save size={18} />
            <span>{cargando ? 'Guardando...' : esEdicion ? 'Guardar cambios' : 'Guardar mascota'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default FormularioMascota;
