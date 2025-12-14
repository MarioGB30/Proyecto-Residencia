import axios from "axios";

const API_URL = "http://localhost:8080/api/manual-lineamientos";

// Crear lineamiento
export const crearLineamiento = (lineamientoData) =>
  axios.post(API_URL, lineamientoData);

// Actualizar lineamiento
export const actualizarLineamiento = (id, lineamientoData) =>
  axios.put(`${API_URL}/${id}`, lineamientoData);

// Eliminar lineamiento
export const eliminarLineamiento = (id) => axios.delete(`${API_URL}/${id}`);

// Listar todos los lineamientos
export const obtenerTodosLineamientos = () => axios.get(API_URL);

// Obtener lineamiento por ID
export const obtenerLineamientoPorId = (id) => axios.get(`${API_URL}/${id}`);

// Buscar por subcapítulo
export const obtenerLineamientosPorSubCapitulo = (subCapitulo) =>
  axios.get(`${API_URL}/subcapitulo/${subCapitulo}`);

// Buscar por categoría
export const obtenerLineamientosPorCategoria = (categoriaId) =>
  axios.get(`${API_URL}/categoria/${categoriaId}`);
