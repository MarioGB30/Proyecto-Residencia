import axios from "axios";

const API_URL = "http://localhost:8080/api/libros";

// Crear libro
export const crearLibro = (libroData) => axios.post(API_URL, libroData);

// Actualizar libro
export const actualizarLibro = (id, libroData) =>
  axios.put(`${API_URL}/${id}`, libroData);

// Eliminar libro
export const eliminarLibro = (id) => axios.delete(`${API_URL}/${id}`);

// Listar todos los libros
export const obtenerTodosLibros = () => axios.get(API_URL);

// Obtener libro por ID
export const obtenerLibroPorId = (id) => axios.get(`${API_URL}/${id}`);

// Obtener libro por año
export const obtenerLibroPorAnio = (anio) =>
  axios.get(`${API_URL}/anio/${anio}`);

// Obtener libro por nombre
export const obtenerLibroPorNombre = (nombreLibro) =>
  axios.get(`${API_URL}/nombre/${nombreLibro}`);

// Buscar libros por nombre
export const buscarLibrosPorNombre = (nombre) =>
  axios.get(`${API_URL}/buscar/nombre`, { params: { nombre } });

// Buscar libros por año
export const buscarLibrosPorAnio = (anio) =>
  axios.get(`${API_URL}/buscar/anio`, { params: { anio } });

// Contar libros por año
export const contarLibrosPorAnio = (anio) =>
  axios.get(`${API_URL}/contar/${anio}`);
