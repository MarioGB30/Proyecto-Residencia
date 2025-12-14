import axios from "axios";

const REST_API_BASE_URL = "http://localhost:8082/api/semestres";

// ✅ Listar todos los periodos
export const listarPeriodos = () => axios.get(REST_API_BASE_URL);

// ✅ Crear nuevo periodo
export const crearPeriodo = (periodo) => axios.post(REST_API_BASE_URL, periodo);

// ✅ Obtener periodo por ID
export const obtenerPeriodoPorId = (id) => axios.get(`${REST_API_BASE_URL}/${id}`);

// ✅ Actualizar periodo existente
export const actualizarPeriodo = (id, periodo) => axios.put(`${REST_API_BASE_URL}/${id}`, periodo);

// ✅ Eliminar periodo
export const eliminarPeriodo = (id) => axios.delete(`${REST_API_BASE_URL}/${id}`);

// ✅ Toggle activo (PATCH ligero) — actualiza solo el campo `activo`
export const toggleActivoPeriodo = (id, activo) => axios.patch(`${REST_API_BASE_URL}/${id}/activo`, { activo });
