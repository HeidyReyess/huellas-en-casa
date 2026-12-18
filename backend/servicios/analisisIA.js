/**
 * SERVICIO: análisis de solicitudes con Inteligencia Artificial (DeepSeek)
 *
 * Envía a la IA las respuestas de la lista de chequeo y los datos de la mascota.
 * La IA NO decide: devuelve un análisis (puntaje, riesgo, contradicciones,
 * compatibilidad y preguntas) para ayudar al administrador.
 *
 * Privacidad: NO se envían nombre, correo, teléfono ni dirección del adoptante.
 * Requiere la variable DEEPSEEK_API_KEY en el archivo .env
 */

const URL_DEEPSEEK = 'https://api.deepseek.com/chat/completions';
const MODELO = 'deepseek-chat';
const TIEMPO_MAXIMO_MS = 20000; // 20 segundos

const RIESGOS = ['bajo', 'medio', 'alto'];
const RECOMENDACIONES = ['aprobar', 'entrevista', 'rechazar'];

// Resultado que se guarda cuando la IA no responde
const noDisponible = (motivo) => ({
  estado: 'no disponible',
  error: motivo,
  fecha: new Date()
});

/**
 * Arma los datos (sin información personal) que se le envían a la IA
 */
const armarDatos = (solicitud, mascota) => ({
  mascota: {
    tipo: mascota.tipo === 'Otro' ? mascota.tipoOtro || 'Otro' : mascota.tipo,
    raza: mascota.raza,
    edad: mascota.edadTexto || mascota.edadCategoria,
    tamano: mascota.tamano,
    caracteristicas: mascota.caracteristicas,
    descripcion: mascota.descripcion
  },
  adoptante: {
    tipoVivienda: solicitud.tipoVivienda,
    tieneOtrasMascotas: solicitud.tieneMascotas,
    motivo: solicitud.motivo,
    comentarios: solicitud.comentarios,
    subioFotoDelEspacio: Boolean(solicitud.fotoEspacio),
    chequeo: solicitud.chequeo,
    requisitosCumplidos: `${solicitud.requisitosCumplidos}/${solicitud.requisitosTotal} (${solicitud.porcentaje}%)`
  }
});

const INSTRUCCIONES = `Eres un asistente de una fundación de adopción de mascotas en Colombia.
Analizas solicitudes de adopción para AYUDAR al administrador; tú no decides.
Revisa con cuidado:
1. Contradicciones entre las respuestas (ej. trabaja tiempo completo pero dice tener muchas horas libres; vive en apartamento pequeño pero dice tener mucho espacio).
2. Compatibilidad entre el hogar y ESTA mascota (tamaño, edad, energía, niños, otras mascotas, patio, tiempo).
3. Riesgos de abandono o devolución.
Responde SOLO con un objeto JSON válido, en español, con esta forma exacta:
{
  "puntaje": número de 0 a 100,
  "riesgo": "bajo" | "medio" | "alto",
  "resumen": "2 o 3 frases para el administrador",
  "contradicciones": ["..."],
  "compatibilidad": "1 o 2 frases sobre si el hogar es adecuado para esta mascota",
  "preguntasEntrevista": ["3 preguntas concretas para verificar lo que dijo"],
  "recomendacion": "aprobar" | "entrevista" | "rechazar"
}
Si no hay contradicciones, devuelve "contradicciones": [].`;

/**
 * Llama a DeepSeek y devuelve el análisis listo para guardar en la solicitud.
 * Nunca lanza error: si algo falla, devuelve { estado: 'no disponible' }.
 */
const analizarSolicitud = async (solicitud, mascota) => {
  const clave = process.env.DEEPSEEK_API_KEY;
  if (!clave) {
    return noDisponible('Falta configurar DEEPSEEK_API_KEY en el archivo .env');
  }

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
          { role: 'user', content: JSON.stringify(armarDatos(solicitud, mascota)) }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.2
      }),
      signal: controlador.signal
    });

    if (!respuesta.ok) {
      return noDisponible(`La IA respondió con error ${respuesta.status}`);
    }

    const data = await respuesta.json();
    const texto = data?.choices?.[0]?.message?.content || '{}';
    const r = JSON.parse(texto);

    // Limpiar y validar lo que devolvió la IA
    const puntaje = Math.max(0, Math.min(100, Math.round(Number(r.puntaje) || 0)));
    return {
      estado: 'listo',
      puntaje,
      riesgo: RIESGOS.includes(r.riesgo) ? r.riesgo : 'medio',
      resumen: String(r.resumen || ''),
      contradicciones: Array.isArray(r.contradicciones) ? r.contradicciones.map(String) : [],
      compatibilidad: String(r.compatibilidad || ''),
      preguntasEntrevista: Array.isArray(r.preguntasEntrevista) ? r.preguntasEntrevista.map(String) : [],
      recomendacion: RECOMENDACIONES.includes(r.recomendacion) ? r.recomendacion : 'entrevista',
      fecha: new Date()
    };
  } catch (error) {
    const motivo = error.name === 'AbortError' ? 'La IA tardó demasiado en responder' : 'No se pudo conectar con la IA';
    console.error('Error en análisis IA:', error.message);
    return noDisponible(motivo);
  } finally {
    clearTimeout(temporizador);
  }
};

module.exports = { analizarSolicitud };
