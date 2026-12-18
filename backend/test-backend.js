const http = require('http');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = require('./server');

const BASE_URL = 'http://127.0.0.1:5000';
let server;

async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const config = {
    method: options.method || 'GET',
    headers
  };

  if (options.body) {
    config.body = JSON.stringify(options.body);
  }

  const res = await fetch(url, config);
  let data;
  const text = await res.text();
  try {
    data = JSON.parse(text);
  } catch (e) {
    data = text;
  }
  return { status: res.status, data };
}

let totalTests = 0;
let passedTests = 0;

function assert(description, condition, details = '') {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  ✓ ${description}`);
  } else {
    console.error(`  ✗ FALLÓ: ${description} ${details ? '- ' + JSON.stringify(details) : ''}`);
  }
}

async function runTests() {
  console.log('\n======================================================');
  console.log('  INICIANDO SUITE DE PRUEBAS DEL BACKEND HUELLAS EN CASA');
  console.log('======================================================\n');

  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/huellas_en_casa');
    server = http.createServer(app);
    await new Promise((resolve) => server.listen(5000, resolve));
    console.log('Servidor de prueba iniciado en puerto 5000.\n');

    // 1. GET PÚBLICO
    console.log('--- 1. Pruebas de Rutas Públicas (GET) ---');
    const resMascotas = await request('/api/mascotas');
    assert('GET /api/mascotas responde status 200', resMascotas.status === 200);
    assert('GET /api/mascotas devuelve un array con datos', Array.isArray(resMascotas.data) && resMascotas.data.length > 0);

    const primeraMascota = resMascotas.data[0];
    assert('Mascota contiene campo id y no _id', primeraMascota && primeraMascota.id && !primeraMascota._id);
    assert('Mascota no incluye __v', primeraMascota && primeraMascota.__v === undefined);

    const resMascotaDetalle = await request(`/api/mascotas/${primeraMascota.id}`);
    assert('GET /api/mascotas/:id responde status 200', resMascotaDetalle.status === 200);
    assert('GET /api/mascotas/:id devuelve la mascota correcta', resMascotaDetalle.data.nombre === primeraMascota.nombre);

    // 2. REGISTRO Y LOGIN
    console.log('\n--- 2. Pruebas de Autenticación (Registro y Login) ---');
    const timestamp = Date.now();
    const emailAdoptante = `heidy_adoptante_${timestamp}@test.com`;
    const passwordAdoptante = 'Adoptante123';

    // Intento de registrarse con rol 'admin' (debe ser ignorado)
    const resRegistro = await request('/api/auth/registro', {
      method: 'POST',
      body: {
        nombre: 'Heidy Adoptante',
        email: emailAdoptante,
        password: passwordAdoptante,
        rol: 'admin' // Debe ser ignorado por la regla de negocio
      }
    });

    assert('POST /api/auth/registro responde status 201', resRegistro.status === 201);
    assert('El registro asigna SIEMPRE rol "adoptante" e ignora el body', resRegistro.data.usuario && resRegistro.data.usuario.rol === 'adoptante');
    assert('La respuesta de registro no contiene password', resRegistro.data.usuario && !resRegistro.data.usuario.password);
    assert('Registro devuelve un token JWT válido', typeof resRegistro.data.token === 'string');

    // Registro con correo duplicado -> 409
    const resRegistroDuplicado = await request('/api/auth/registro', {
      method: 'POST',
      body: {
        nombre: 'Heidy Dos',
        email: emailAdoptante,
        password: 'Password123'
      }
    });
    assert('Registro con correo existente responde 409', resRegistroDuplicado.status === 409);

    // Login Adoptante
    const resLoginAdoptante = await request('/api/auth/login', {
      method: 'POST',
      body: {
        email: emailAdoptante,
        password: passwordAdoptante
      }
    });
    assert('Login adoptante responde 200', resLoginAdoptante.status === 200);
    assert('Login adoptante devuelve token y rol adoptante', resLoginAdoptante.data.usuario && resLoginAdoptante.data.usuario.rol === 'adoptante');
    const tokenAdoptante = resLoginAdoptante.data.token;

    // Login Admin
    const resLoginAdmin = await request('/api/auth/login', {
      method: 'POST',
      body: {
        email: 'admin@huellas.com',
        password: 'Admin123'
      }
    });
    assert('Login admin responde 200 con credenciales del seed', resLoginAdmin.status === 200);
    assert('Login admin devuelve rol admin', resLoginAdmin.data.usuario && resLoginAdmin.data.usuario.rol === 'admin');
    const tokenAdmin = resLoginAdmin.data.token;

    // Login con contraseña incorrecta -> 401 genérico
    const resLoginInvalido = await request('/api/auth/login', {
      method: 'POST',
      body: {
        email: 'admin@huellas.com',
        password: 'ContrasenaIncorrecta'
      }
    });
    assert('Login incorrecto responde 401', resLoginInvalido.status === 401);
    assert('Login incorrecto devuelve mensaje genérico', resLoginInvalido.data.mensaje === 'Correo o contraseña incorrectos');

    // 3. SEGURIDAD Y MIDDLEWARE (401 Y 403)
    console.log('\n--- 3. Pruebas de Autorización (401 y 403) ---');
    // 401 sin token
    const resSinToken1 = await request('/api/mascotas', { method: 'POST', body: { nombre: 'Perro Test' } });
    assert('POST /api/mascotas sin token responde 401', resSinToken1.status === 401);

    const resSinToken2 = await request('/api/solicitudes', { method: 'POST', body: { mascotaId: primeraMascota.id } });
    assert('POST /api/solicitudes sin token responde 401', resSinToken2.status === 401);

    // 403 adoptante en ruta admin
    const resAdoptanteEnMascotas = await request('/api/mascotas', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenAdoptante}` },
      body: {
        nombre: 'Max',
        tipo: 'Perro',
        raza: 'Labrador',
        edadTexto: '1 año',
        sexo: 'Macho',
        descripcion: 'Max es alegre'
      }
    });
    assert('Adoptante intentando POST /api/mascotas recibe 403 Forbidden', resAdoptanteEnMascotas.status === 403);

    const resAdoptanteEnSolicitudes = await request('/api/solicitudes', {
      headers: { Authorization: `Bearer ${tokenAdoptante}` }
    });
    assert('Adoptante intentando GET /api/solicitudes recibe 403 Forbidden', resAdoptanteEnSolicitudes.status === 403);

    // 4. ADMIN GESTIONA MASCOTA (POST / PUT)
    console.log('\n--- 4. Pruebas de Gestión de Mascotas por Admin ---');
    const resCrearMascota = await request('/api/mascotas', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenAdmin}` },
      body: {
        nombre: 'Firulais Test',
        tipo: 'Perro',
        raza: 'Criollo',
        edadCategoria: 'Joven',
        edadTexto: '1 año',
        tamano: 'Mediano',
        sexo: 'Macho',
        ciudad: 'Neiva',
        descripcion: 'Firulais es un perrito muy juguetón y dócil',
        caracteristicas: ['Amigable', 'Sociable'],
        disponible: true
      }
    });
    assert('Admin puede crear mascota (status 201)', resCrearMascota.status === 201);
    const mascotaPrueba = resCrearMascota.data.mascota;
    assert('La nueva mascota tiene disponible: true', mascotaPrueba && mascotaPrueba.disponible === true);

    // 5. SOLICITUDES Y REGLAS DE NEGOCIO
    console.log('\n--- 5. Pruebas de Solicitudes y Reglas de Negocio ---');
    // Adoptante 1 crea solicitud para mascotaPrueba
    const resSolicitud1 = await request('/api/solicitudes', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenAdoptante}` },
      body: {
        mascotaId: mascotaPrueba.id,
        motivo: 'Quiero darle mucho amor en mi casa con patio amplio.',
        telefono: '3110001122',
        direccion: 'Calle 10 # 5-20'
      }
    });
    assert('Adoptante crea solicitud para mascota disponible (status 201)', resSolicitud1.status === 201);
    const solicitud1 = resSolicitud1.data.solicitud;
    assert('La solicitud queda en estado "pendiente"', solicitud1 && solicitud1.estado === 'pendiente');

    // Regla: No permitir 2 solicitudes pendientes para la misma mascota del mismo adoptante
    const resSolicitudDuplicada = await request('/api/solicitudes', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenAdoptante}` },
      body: {
        mascotaId: mascotaPrueba.id,
        motivo: 'Segundo intento'
      }
    });
    assert('Adoptante no puede tener dos solicitudes pendientes para la misma mascota (status 409)', resSolicitudDuplicada.status === 409);

    // Crear un segundo adoptante para tener otra solicitud pendiente sobre la misma mascota
    const emailAdoptante2 = `carlos_adoptante_${timestamp}@test.com`;
    const resReg2 = await request('/api/auth/registro', {
      method: 'POST',
      body: {
        nombre: 'Carlos Adoptante',
        email: emailAdoptante2,
        password: 'Password123'
      }
    });
    const tokenAdoptante2 = resReg2.data.token;

    const resSolicitud2 = await request('/api/solicitudes', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenAdoptante2}` },
      body: {
        mascotaId: mascotaPrueba.id,
        motivo: 'Tengo un gato y busco un compañero perro.'
      }
    });
    assert('Segundo adoptante crea solicitud pendiente para la misma mascota (status 201)', resSolicitud2.status === 201);
    const solicitud2 = resSolicitud2.data.solicitud;

    // Admin consulta solicitudes (GET /api/solicitudes)
    const resAdminSolicitudes = await request('/api/solicitudes', {
      headers: { Authorization: `Bearer ${tokenAdmin}` }
    });
    assert('Admin puede consultar todas las solicitudes (status 200)', resAdminSolicitudes.status === 200);
    assert('Las solicitudes incluyen datos poblados de usuario y mascota', resAdminSolicitudes.data.some(s => s.usuario && s.usuario.nombre && s.mascota && s.mascota.nombre));

    // Admin aprueba la solicitud1
    const resAprobar = await request(`/api/solicitudes/${solicitud1.id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${tokenAdmin}` },
      body: { estado: 'aprobada' }
    });
    assert('Admin aprueba solicitud pendiente (status 200)', resAprobar.status === 200);
    assert('La solicitud aprobada tiene estado "aprobada"', resAprobar.data.solicitud.estado === 'aprobada');

    // Confirmar que la mascota quedó en disponible=false
    const resMascotaAprobada = await request(`/api/mascotas/${mascotaPrueba.id}`);
    assert('La mascota asociada queda con disponible: false tras la aprobación', resMascotaAprobada.data.disponible === false);

    // Confirmar que la segunda solicitud pendiente quedó rechazada automáticamente
    const resAdminSolicitudesPost = await request('/api/solicitudes', {
      headers: { Authorization: `Bearer ${tokenAdmin}` }
    });
    const solicitud2Actualizada = resAdminSolicitudesPost.data.find(s => s.id === solicitud2.id);
    assert('Las demás solicitudes pendientes de esa mascota quedan automáticamente rechazadas', solicitud2Actualizada && solicitud2Actualizada.estado === 'rechazada');

    // Intentar solicitar una mascota no disponible -> 400
    const resSolicitarNoDisponible = await request('/api/solicitudes', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenAdoptante2}` },
      body: {
        mascotaId: mascotaPrueba.id,
        motivo: 'Intento de adopción cuando ya no está disponible'
      }
    });
    assert('No se permite solicitud a mascota no disponible (status 400)', resSolicitarNoDisponible.status === 400);

    // Intentar aprobar o rechazar una solicitud que ya no está pendiente -> 400
    const resReAprobar = await request(`/api/solicitudes/${solicitud1.id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${tokenAdmin}` },
      body: { estado: 'rechazada' }
    });
    assert('Solo se puede aprobar o rechazar una solicitud pendiente (status 400 si ya fue resuelta)', resReAprobar.status === 400);

    // 6. HISTORIAL AL ELIMINAR MASCOTA
    console.log('\n--- 6. Pruebas de Historial al Eliminar Mascota ---');
    const resEliminar = await request(`/api/mascotas/${mascotaPrueba.id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${tokenAdmin}` }
    });
    assert('Admin elimina mascota con solicitudes (status 200)', resEliminar.status === 200);

    const resSolicitudesHistorial = await request('/api/solicitudes', {
      headers: { Authorization: `Bearer ${tokenAdmin}` }
    });
    assert('GET /api/solicitudes no falla tras eliminar una mascota con historial', resSolicitudesHistorial.status === 200);
    const historialItem = resSolicitudesHistorial.data.find(s => s.id === solicitud1.id);
    assert('El historial de la solicitud se conserva con los datos de la mascota', historialItem && historialItem.mascota && historialItem.mascota.nombre === 'Firulais Test');

    console.log('\n======================================================');
    console.log(`  RESUMEN: ${passedTests}/${totalTests} PRUEBAS PASADAS CON ÉXITO`);
    console.log('======================================================\n');

  } catch (error) {
    console.error('Error fatal durante la ejecución de pruebas:', error);
  } finally {
    if (server) {
      server.close();
    }
    await mongoose.connection.close();
    process.exit(passedTests === totalTests ? 0 : 1);
  }
}

runTests();
