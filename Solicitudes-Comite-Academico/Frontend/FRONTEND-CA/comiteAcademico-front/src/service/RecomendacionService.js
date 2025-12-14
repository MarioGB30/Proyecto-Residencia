import axios from "axios";

const API_URL = "http://localhost:8080/api/recomendaciones";

export const crearRecomendacionCompleta = (recomendacion) => {
  return axios.post(`${API_URL}`, recomendacion);
};

export const obtenerDatosSolicitudParaRecomendacion = (solicitudId) => {
  return axios.get(`${API_URL}/solicitud/${solicitudId}/datos`);
};

// Nuevo método para obtener recomendaciones por solicitud
export const obtenerRecomendacionesPorSolicitud = (solicitudId) => {
    return axios.get(`${API_URL}/solicitud/${solicitudId}`);
};

// NUEVO: Método por ID de recomendación directo
export const obtenerRecomendacionPorId = (recomendacionId) => {
    return axios.get(`${API_URL}/${recomendacionId}`);
};

// ✅ Crear recomendación COMPLETA (con reunión, foja, libro y lineamientos)
/*
export const crearRecomendacionCompleta = (recomendacionCompletaDto) => {
  return axios.post(`${API_URL}/completa`, recomendacionCompletaDto);
};
*/
