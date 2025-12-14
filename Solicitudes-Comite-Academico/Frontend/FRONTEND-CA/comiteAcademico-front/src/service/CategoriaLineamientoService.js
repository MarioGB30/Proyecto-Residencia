import axios from "axios";

const API_URL = "http://localhost:8080/api/categorias-lineamientos";

// Crear categoría
export const crearCategoria = (categoriaData) =>
  axios.post(API_URL, categoriaData);

// Actualizar categoría
export const actualizarCategoria = (id, categoriaData) =>
  axios.put(`${API_URL}/${id}`, categoriaData);

// Eliminar categoría
export const eliminarCategoria = (id) => axios.delete(`${API_URL}/${id}`);

// Listar todas las categorías
export const obtenerTodasCategorias = () => axios.get(API_URL);

// Obtener categoría por ID
export const obtenerCategoriaPorId = (id) =>
  axios.get(`${API_URL}/${id}`);

// Buscar por nombre
export const buscarCategoriasPorNombre = (nombre) =>
  axios.get(`${API_URL}/buscar?nombre=${nombre}`);

/*
export const obtenerLineamientosPorCategoria = (id) =>
  axios.get(`${API_URL}/${id}/lineamientos`);
*/
// Listar todas las categorías (CORREGIDO - usa axios directamente)
export const obtenerTodasLasCategorias = () => axios.get(API_URL);

export const obtenerLineamientosPorCategoria = (categoriaId) => {
    return api.get(`${API_URL}/${categoriaId}/lineamientos`);
};

