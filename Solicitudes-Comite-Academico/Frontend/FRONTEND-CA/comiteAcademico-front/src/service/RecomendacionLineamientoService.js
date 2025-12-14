import axios from "axios";

const API_URL = "http://localhost:8080/api/recomendaciones-lineamientos";

export const RecomendacionLineamientosService = {
  // Obtener lineamientos por recomendación ID
  obtenerLineamientosPorRecomendacion: async (recomendacionId) => {
    try {
      const response = await axios.get(`${API_URL}/${recomendacionId}/lineamientos`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener lineamientos de la recomendación:', error);
      throw error;
    }
  },

  // Agregar un lineamiento a una recomendación
  agregarLineamientoARecomendacion: async (recomendacionId, lineamientoId) => {
    try {
      const response = await axios.post(`${API_URL}/${recomendacionId}/lineamientos/${lineamientoId}`);
      return response.data;
    } catch (error) {
      console.error('Error al agregar lineamiento a la recomendación:', error);
      throw error;
    }
  },

  // Eliminar una relación (quitar un lineamiento de una recomendación)
  eliminarLineamientoDeRecomendacion: async (relacionId) => {
    try {
      await axios.delete(`${API_URL}/${relacionId}`);
    } catch (error) {
      console.error('Error al eliminar lineamiento de la recomendación:', error);
      throw error;
    }
  }
};