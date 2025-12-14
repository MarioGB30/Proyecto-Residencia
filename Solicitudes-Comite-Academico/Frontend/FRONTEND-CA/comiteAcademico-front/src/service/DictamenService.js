import axios from "axios";

const API_URL = "http://localhost:8080/api/dictamenes";
const MANUAL_LINEAMIENTOS_URL = "http://localhost:8080/api/manual-lineamientos";
const EMPLEADOS_URL = "http://localhost:8080/api/empleados";

export const DictamenService = {
  // Crear un nuevo dictamen
  crearDictamen: async (dictamen) => {
    try {
      const response = await axios.post(`${API_URL}`, dictamen);
      return response.data;
    } catch (error) {
      console.error('Error al crear dictamen:', error);
      throw error;
    }
  },

  // Obtener dictamen por ID
  obtenerDictamenPorId: async (dictamenId) => {
    try {
      const response = await axios.get(`${API_URL}/${dictamenId}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener dictamen:', error);
      throw error;
    }
  },

  // Obtener dictamen por recomendación
  obtenerDictamenPorRecomendacion: async (recomendacionId) => {
    try {
      const response = await axios.get(`${API_URL}/recomendacion/${recomendacionId}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener dictamen por recomendación:', error);
      throw error;
    }
  },

  // Actualizar dictamen
  actualizarDictamen: async (dictamenId, dictamen) => {
    try {
      const response = await axios.put(`${API_URL}/${dictamenId}`, dictamen);
      return response.data;
    } catch (error) {
      console.error('Error al actualizar dictamen:', error);
      throw error;
    }
  },

  // Obtener todos los lineamientos disponibles - CORREGIDO
  obtenerLineamientosDisponibles: async () => {
    try {
      console.log('Solicitando lineamientos desde:', MANUAL_LINEAMIENTOS_URL);
      const response = await axios.get(MANUAL_LINEAMIENTOS_URL);
      console.log('Respuesta de lineamientos:', response);
      return response;
    } catch (error) {
      console.error('Error al obtener lineamientos:', error);
      console.error('Detalles del error:', error.response?.data);
      throw error;
    }
  },

  // Obtener empleados (para el director)
  obtenerEmpleados: async () => {
    try {
      console.log('Solicitando empleados desde:', EMPLEADOS_URL);
      const response = await axios.get(EMPLEADOS_URL);
      console.log('Respuesta de empleados:', response);
      return response;
    } catch (error) {
      console.error('Error al obtener empleados:', error);
      console.error('Detalles del error:', error.response?.data);
      throw error;
    }
  }
};