// Dirección del backend: en internet viene de la variable REACT_APP_API_URL
// (se configura en Vercel); en el computador usa localhost.
const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/**
 * Función centralizada para realizar peticiones al backend de Huellas en Casa
 * @param {string} endpoint Ruta relativa (ej: '/mascotas', '/auth/login')
 * @param {string} metodo Método HTTP ('GET', 'POST', 'PUT', 'DELETE')
 * @param {object|null} body Cuerpo de la petición en formato objeto
 * @returns {Promise<any>} Datos retornados por la API
 */
export async function llamarApi(endpoint, metodo = 'GET', body = null) {
  const ruta = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${API_BASE}${ruta}`;

  const token = localStorage.getItem('token');
  const headers = {};

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const opciones = {
    method: metodo,
    headers
  };

  if (body) {
    headers['Content-Type'] = 'application/json';
    opciones.body = JSON.stringify(body);
  }

  const respuesta = await fetch(url, opciones);

  let data = null;
  const texto = await respuesta.text();
  try {
    data = texto ? JSON.parse(texto) : {};
  } catch (e) {
    data = { mensaje: texto };
  }

  if (!respuesta.ok) {
    if (respuesta.status === 401 && token && !ruta.startsWith('/auth/')) {
      localStorage.removeItem('usuario');
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    const mensajeError = (data && data.mensaje) || 'Ocurrió un error en la solicitud.';
    throw new Error(mensajeError);
  }

  return data;
}

/**
 * Sube una imagen al backend (solo admin) y devuelve la URL donde quedó guardada.
 * @param {File} archivo Archivo elegido con <input type="file">
 * @returns {Promise<string>} URL de la imagen
 */
export async function subirImagen(archivo) {
  const datos = new FormData();
  datos.append('imagen', archivo);

  const token = localStorage.getItem('token');
  const respuesta = await fetch(`${API_BASE}/subidas`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: datos
  });

  const data = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    throw new Error(data.mensaje || 'No se pudo subir la imagen.');
  }
  return data.ruta;
}

export default llamarApi;
