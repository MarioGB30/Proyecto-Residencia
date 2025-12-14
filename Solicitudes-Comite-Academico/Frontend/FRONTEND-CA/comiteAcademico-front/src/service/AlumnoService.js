// services/AlumnoService.js
import axios from 'axios';

const API_URL = 'http://localhost:8080/api/alumnos';

// Crear alumno
export const crearAlumno = (alumnoData) => axios.post(API_URL, alumnoData);

// Listar todos los alumnos
export const listarAlumnos = () => axios.get(API_URL);

// Obtener alumno por ID
export const obtenerAlumnoPorId = (id) => axios.get(`${API_URL}/${id}`);

// Actualizar alumno
export const actualizarAlumno = (id, alumnoData) => axios.put(`${API_URL}/${id}`, alumnoData);

// Eliminar alumno
export const eliminarAlumno = (id) => axios.delete(`${API_URL}/${id}`);

// Buscar alumno por número de control
export const buscarAlumnoPorNumeroControl = (numeroControl) =>
  axios.get(`${API_URL}/buscar?numeroControl=${numeroControl}`);
