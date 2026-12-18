/**
 * SERVICIO: chatbot Huellitas con Inteligencia Artificial (DeepSeek)
 *
 * Recibe la conversación y las mascotas disponibles, y devuelve la respuesta
 * del asistente. Si la IA falla o no hay clave, devuelve null y el frontend
 * usa las respuestas fijas de respaldo (datos.js).
 *
 * Privacidad: solo se envía lo que la persona escribe en el chat y los datos
 * públicos de las mascotas. Requiere DEEPSEEK_API_KEY en el archivo .env
 */

const URL_DEEPSEEK = 'https://api.deepseek.com/chat/completions';
const MODELO = 'deepseek-chat';
const TIEMPO_MAXIMO_MS = 20000; // 20 segundos

const INSTRUCCIONES = `Eres Huellitas, el asistente de "Huellas en Casa", una fundación de adopción de mascotas en Colombia.
Tu función es ORIENTAR a las personas que quieren adoptar.

Cómo funciona la adopción en Huellas en Casa:
1. La persona se registra o inicia sesión en la página.
2. En la sección "Mascotas" elige una mascota y presiona "Adoptar".
3. Llena la solicitud con la lista de chequeo: datos personales (debe ser mayor de edad), vivienda (si es arrendada necesita permiso del dueño), horas que tiene disponibles y horas que la mascota estaría sola, presupuesto para veterinario, experiencia con mascotas y compromisos (vacunar, esterilizar, no abandonar, aceptar seguimiento). Puede subir una foto del espacio.
4. El administrador revisa la solicitud. Puede pedir una entrevista o una visita al hogar.
5. La solicitud queda aprobada o rechazada (con el motivo). El estado se ve en "Mis solicitudes".
- La adopción no tiene costo.
- Para otras dudas, la persona puede escribir en la página "Contacto".

Reglas:
- Responde en español, amable y corto (máximo 80 palabras), en texto plano, sin markdown ni asteriscos.
- Para recomendar mascotas usa SOLO las de la lista "mascotasDisponibles". Nunca inventes mascotas. Si no hay una adecuada, dilo.
- Para recomendar, ten en cuenta el hogar que describe la persona (tamaño de la vivienda, tiempo libre, niños, otras mascotas).
- No pidas datos personales (nombre, teléfono, dirección, cédula, correo).
- No prometas que una solicitud será aprobada: la decisión es del administrador.
- Puedes dar consejos generales de cuidado (vacunas, alimentación, esterilización, adaptación), pero ante síntomas de enfermedad recomienda ir al veterinario.
- Si preguntan algo que no tiene que ver con mascotas o adopción, responde con amabilidad que solo puedes ayudar con eso.`;

// Datos públicos de las mascotas que se le pasan a la IA
const armarMascotas = (mascotas) =>
  mascotas.map((m) => ({
    nombre: m.nombre,
    tipo: m.tipo === 'Otro' ? m.tipoOtro || 'Otro' : m.tipo,
    raza: m.raza,
    edad: m.edadTexto || m.edadCategoria,
    tamano: m.tamano,
    sexo: m.sexo,
    ciudad: m.ciudad,
    caracteristicas: m.caracteristicas,
    descripcion: m.descripcion
  }));

/**
 * @param {Array<{rol:'user'|'assistant', texto:string}>} conversacion
 * @param {Array} mascotas Mascotas disponibles
 * @returns {Promise<string|null>} Respuesta de la IA o null si falló
 */
const responderChat = async (conversacion, mascotas) => {
  const clave = process.env.DEEPSEEK_API_KEY;
  if (!clave) return null;

  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), TIEMPO_MAXIMO_MS);

  try {
    const respuesta = await fetch(URL_DEEPSEEK, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${clave}`
      },
      body: JSON.stringify({
        model: MODELO,
        messages: [
          { role: 'system', content: INSTRUCCIONES },
          { role: 'system', content: `mascotasDisponibles: ${JSON.stringify(armarMascotas(mascotas))}` },
          ...conversacion.map((m) => ({ role: m.rol, content: m.texto }))
        ],
        temperature: 0.5,
        max_tokens: 300
      }),
      signal: controlador.signal
    });

    if (!respuesta.ok) {
      console.error('Chat IA respondió con error', respuesta.status);
      return null;
    }

    const data = await respuesta.json();
    const texto = data?.choices?.[0]?.message?.content;
    return texto ? String(texto).trim() : null;
  } catch (error) {
    console.error('Error en chat IA:', error.message);
    return null;
  } finally {
    clearTimeout(temporizador);
  }
};

module.exports = { responderChat };
