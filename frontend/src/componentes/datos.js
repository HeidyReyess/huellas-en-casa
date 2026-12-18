import { Dog, Cat, Rabbit, PawPrint } from "lucide-react";

// Imágenes locales disponibles
import fotoLuna   from "../img/mascotas/Luna.jpg";
import fotoRocky  from "../img/mascotas/Rocky.jpg";
import fotoSimon  from "../img/mascotas/Simon.jpg";
import fotoCoco   from "../img/mascotas/coco.jpg";
import fotoBella  from "../img/mascotas/Bella.jpg";
import fotoTom    from "../img/mascotas/Tom.jpg";

/* ---------------------------------------------------------
   Datos de mascotas disponibles
--------------------------------------------------------- */
export const MASCOTAS = [
  { id: 1,  nombre: "Luna",   tipo: "Perro",  raza: "Mestiza",       edadCategoria: "Cachorro", edadTexto: "4 meses",  tamano: "Mediano", sexo: "Hembra", ciudad: "Neiva", descripcion: "Luna es juguetona y muy sociable con otros perros. Le encanta correr en espacios abiertos y aprende comandos rápido.",                             color: "#E2A33D", foto: fotoLuna,  caracteristicas: ["Sociable", "Activa", "Juguetona"] },
  { id: 2,  nombre: "Rocky",  tipo: "Perro",  raza: "Criollo",       edadCategoria: "Cachorro", edadTexto: "2 meses",  tamano: "Pequeño", sexo: "Macho",  ciudad: "Neiva", descripcion: "Rocky fue rescatado hace poco. Está en proceso de sociabilización, necesita paciencia y cariño.",                                                    color: "#E2A33D", foto: fotoRocky, caracteristicas: ["Tranquila", "Cariñosa"] },
  { id: 3,  nombre: "Bella",  tipo: "Perro",  raza: "Pastor Mestizo",edadCategoria: "Adulto",   edadTexto: "2 años",   tamano: "Grande",  sexo: "Hembra", ciudad: "Neiva", descripcion: "Bella es muy activa, ideal para alguien que le guste hacer ejercicio o salir a caminar largas distancias.",                                           color: "#E2A33D", foto: fotoBella, caracteristicas: ["Activa", "Sociable"] },
  { id: 4,  nombre: "Simón",  tipo: "Gato",   raza: "Siamés",        edadCategoria: "Senior",   edadTexto: "8 años",   tamano: "Mediano", sexo: "Macho",  ciudad: "Neiva", descripcion: "Simón es tranquilo y busca un hogar calmado. Ya fue esterilizado y tiene todas sus vacunas al día.",                                                   color: "#6E8F73", foto: fotoSimon, caracteristicas: ["Tranquila", "Ideal apartamento"] },
  { id: 5,  nombre: "Tom",    tipo: "Gato",   raza: "Persa Mestizo", edadCategoria: "Cachorro", edadTexto: "5 meses",  tamano: "Pequeño", sexo: "Macho",  ciudad: "Neiva", descripcion: "Tom es curioso y juguetón todo el día. Se adapta bien a apartamentos y le gusta trepar.",                                                             color: "#6E8F73", foto: fotoTom,   caracteristicas: ["Juguetona", "Ideal apartamento"] },
  { id: 6,  nombre: "Coco",   tipo: "Conejo", raza: "Enano",         edadCategoria: "Joven",    edadTexto: "10 meses", tamano: "Pequeño", sexo: "Hembra", ciudad: "Neiva", descripcion: "Coco vive bien en espacios pequeños. Necesita una jaula amplia y acceso diario para moverse libremente.",                                              color: "#B37FE0", foto: fotoCoco,  caracteristicas: ["Tranquila", "Ideal apartamento"] },
];

export const ICONO_TIPO = { Perro: Dog, Gato: Cat, Conejo: Rabbit, default: PawPrint };

export const TIPOS  = ["Todos", "Perro", "Gato", "Conejo", "Otro"];
export const EDADES = ["Todas", "Cachorro", "Joven", "Adulto", "Senior"];
export const TAMANOS = ["Todos", "Pequeño", "Mediano", "Grande"];
export const RAZAS  = ["Todas", "Mestiza", "Criollo", "Pastor Mestizo", "Siamés", "Persa Mestizo", "Enano"];

/* ---------------------------------------------------------
   Chatbot
--------------------------------------------------------- */
const RESPUESTAS_BOT = [
  { palabras: ["requisito", "necesito", "documento", "papel"],       respuesta: "Para adoptar debes ser mayor de edad, registrarte y llenar la solicitud con la lista de chequeo: tu vivienda, las horas que tienes disponibles, tu presupuesto para el veterinario y los compromisos de cuidado. Si vives en arriendo, necesitas permiso del propietario." },
  { palabras: ["costo", "precio", "cuanto", "cuánto", "valor"],      respuesta: "La adopción no tiene costo, pero pedimos una colaboración voluntaria para esterilización y vacunas si la mascota aún no las tiene." },
  { palabras: ["visita", "agendar", "cita", "cuando", "conocer"],    respuesta: "Puedes escribirnos en la página Contacto y coordinamos un horario para que conozcas a la mascota. Si ya enviaste una solicitud, el administrador puede pedirte una entrevista o una visita a tu hogar." },
  { palabras: ["apartamento", "departamento", "espacio"],             respuesta: "Sí, muchas mascotas se adaptan bien a apartamentos, sobre todo las de tamaño pequeño o mediano. En cada ficha indicamos si necesita espacio amplio." },
  { palabras: ["tiempo", "proceso", "demora"],                        respuesta: "El proceso es: envías la solicitud, el administrador la revisa, puede pedirte una entrevista o visita, y luego te da la respuesta. Puedes ver en qué va en Mis solicitudes." },
  { palabras: ["perro", "gato", "conejo", "mascota", "disponible"],    respuesta: "Puedes ver todas las mascotas disponibles en la sección Mascotas. Allí puedes filtrar por tipo, tamaño y edad." },
  { palabras: ["cachorro", "cria", "cría", "pequeño"],                respuesta: "Los cachorros requieren más cuidados iniciales: vacunas periódicas, desparasitación y entrenamiento. Te acompañamos con una guía después de la adopción." },
  { palabras: ["devolver", "problema", "adaptar"],                    respuesta: "Si surge alguna dificultad de adaptación, contáctanos antes de tomar una decisión: ofrecemos orientación gratuita de comportamiento." },
];

export function responderBot(texto) {
  const t = texto.toLowerCase();
  const match = RESPUESTAS_BOT.find(r => r.palabras.some(p => t.includes(p)));
  return match ? match.respuesta : "No tengo información exacta sobre eso. Puedes escribirnos a huellasecasa@gmail.com y te orientamos con más detalle.";
}

export const PREGUNTAS_RAPIDAS = [
  "¿Qué necesito para adoptar?",
  "¿Cuánto cuesta adoptar?",
  "¿Cómo agendo una visita?",
  "¿Sirve si vivo en apartamento?",
];
