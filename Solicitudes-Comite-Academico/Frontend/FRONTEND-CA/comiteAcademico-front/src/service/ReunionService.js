import axios from "axios";

const API_URL = "http://localhost:8080/api/reuniones";

// Crear reunión
export const crearReunion = (reunionData) => axios.post(API_URL, reunionData);

// Actualizar reunión
export const actualizarReunion = (id, reunionData) =>
  axios.put(`${API_URL}/${id}`, reunionData);

// Eliminar reunión
export const eliminarReunion = (id) => axios.delete(`${API_URL}/${id}`);

// Listar todas las reuniones
export const obtenerTodasReuniones = () => axios.get(API_URL);

// Obtener reunión por ID
export const obtenerReunionPorId = (id) => axios.get(`${API_URL}/${id}`);

// Obtener reunión por fecha
export const obtenerReunionPorFecha = (fecha) =>
  axios.get(`${API_URL}/fecha/${fecha}`);

// Obtener reunión por lugar
export const obtenerReunionPorLugar = (lugar) =>
  axios.get(`${API_URL}/lugar/${lugar}`);

// Obtener reuniones entre fechas
export const obtenerReunionesPorRangoFechas = (fechaInicio, fechaFin) =>
  axios.get(`${API_URL}/rango-fechas`, {
    params: { fechaInicio, fechaFin },
  });

// Buscar reuniones por lugar
export const buscarReunionesPorLugar = (lugar) =>
  axios.get(`${API_URL}/buscar`, { params: { lugar } });

// Contar reuniones en rango de fechas
export const contarReunionesPorRangoFechas = (fechaInicio, fechaFin) =>
  axios.get(`${API_URL}/contar`, {
    params: { fechaInicio, fechaFin },
  });
