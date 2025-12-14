import axios from "axios";

const API_URL = "http://localhost:8080/api/solicitudes";

// Crear solicitud
export const crearSolicitud = (solicitudData) => axios.post(API_URL, solicitudData);

// Actualizar solicitud
export const actualizarSolicitud = (id, solicitudData) => axios.put(`${API_URL}/${id}`, solicitudData);

// Eliminar solicitud
export const eliminarSolicitud = (id) => axios.delete(`${API_URL}/${id}`);

// Obtener todas las solicitudes
export const obtenerTodasSolicitudes = () => axios.get(API_URL);

// Obtener solicitud por ID
export const obtenerSolicitudPorId = (id) => axios.get(`${API_URL}/${id}`);

// Cambiar estado de solicitud
export const cambiarEstadoSolicitud = (id, nuevoEstado) =>
  axios.put(`${API_URL}/${id}/cambiar-estado?nuevoEstado=${nuevoEstado}`);

// Obtener solicitudes de un alumno por su ID
export const obtenerSolicitudesPorAlumno = (alumnoId) =>
  axios.get(`${API_URL}/alumno/${alumnoId}`);

// Nuevo método para verificar si una solicitud tiene recomendación
export const verificarRecomendacion = (solicitudId) => {
    return axios.get(`${API_URL}/${solicitudId}/tiene-recomendacion`)
        .then(response => response.data);
};


export const verificarDictamen = (solicitudId) => {
    return axios.get(`${API_URL}/${solicitudId}/tiene-dictamen`)
        .then(response => response.data);
};