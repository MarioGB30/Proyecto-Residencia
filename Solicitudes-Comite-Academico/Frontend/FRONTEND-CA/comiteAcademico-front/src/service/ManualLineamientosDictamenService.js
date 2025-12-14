import axios from "axios";

const API_URL = "http://localhost:8080/api/dictamenes-lineamientos";

export const ManualLineamientosDictamenService = {
  // Agregar lineamiento a dictamen
  agregarLineamientoADictamen: async (dictamenId, lineamientoId) => {
    try {
      const response = await axios.post(`${API_URL}/${dictamenId}/lineamientos/${lineamientoId}`);
      return response.data;
    } catch (error) {
      console.error('Error al agregar lineamiento al dictamen:', error);
      throw error;
    }
  },

  // Obtener lineamientos por dictamen
  obtenerLineamientosPorDictamen: async (dictamenId) => {
    try {
      const response = await axios.get(`${API_URL}/${dictamenId}/lineamientos`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener lineamientos del dictamen:', error);
      throw error;
    }
  },

  // Eliminar relación
  eliminarLineamientoDeDictamen: async (relacionId) => {
    try {
      await axios.delete(`${API_URL}/${relacionId}`);
    } catch (error) {
      console.error('Error al eliminar lineamiento del dictamen:', error);
      throw error;
    }
  }
};