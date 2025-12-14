import axios from 'axios';

const REST_API_BASE_URL = 'http://localhost:8082/api/carreras';
// Ajusta el puerto si tu backend usa otro (por ejemplo, 8080 o 8081)

export const listCarreras = () => axios.get(REST_API_BASE_URL);

export const crearCarrera = (carrera) => axios.post(REST_API_BASE_URL, carrera);

export const obtenerCarreraPorId = (id) => axios.get(`${REST_API_BASE_URL}/${id}`);

export const actualizarCarrera = (id, carrera) => axios.put(`${REST_API_BASE_URL}/${id}`, carrera);

export const eliminarCarrera = (id) => axios.delete(`${REST_API_BASE_URL}/${id}`);

// --- Funcionalidades relacionales ---
export const obtenerAlumnosPorCarrera = (idCarrera) => axios.get(`${REST_API_BASE_URL}/${idCarrera}/alumnos`);

export const agregarAlumnoACarrera = (idCarrera, idAlumno) =>
  axios.post(`${REST_API_BASE_URL}/${idCarrera}/alumnos/${idAlumno}`);

export const quitarAlumnoDeCarrera = (idCarrera, idAlumno) =>
  axios.delete(`${REST_API_BASE_URL}/${idCarrera}/alumnos/${idAlumno}`);

// === Alumnos globales (para seleccionar desde lista) ===
const ALUMNOS_API_URL = 'http://localhost:8082/api/alumno';
export const listAlumnos = () => axios.get(ALUMNOS_API_URL);
