import axios from 'axios'

const REST_API_BASE_URL = 'http://localhost:8080/api/materia';

export const listMaterias = () => axios.get(REST_API_BASE_URL);

export const crearMateria = (materia) => axios.post(REST_API_BASE_URL, materia);

export const obtenerMateriaPorId = (id) => {
    return axios.get(`${REST_API_BASE_URL}/findById/${id}`);
};


export const actualizarMateria = (id, materia) => axios.put(`${REST_API_BASE_URL}/${id}`, materia);
export const eliminarMateria = (id) => axios.delete(`${REST_API_BASE_URL}/${id}`);

export const obtenerAlumnosPorMateria = (id) => {
    return axios.get(`${REST_API_BASE_URL}/${id}/alumnos`);
};

/*
export const inscribirAlumnosEnMateria = async (alumnos) => {
    try {
      const response = await axios.post(`${REST_API_BASE_URL}/inscribir`, alumnos, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data; // Retorna el mensaje de éxito o error del backend
    } catch (error) {
      throw error;
    }
  };
  */

  export const inscribirAlumnosEnMateria = async (data) => {
    try {
      const response = await axios.post(`${REST_API_BASE_URL}/inscribir`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      return response.data;
    } catch (error) {
      throw error;
    }
  };

// services/MateriaService.js
// Agregar este método junto a los existentes
export const obtenerMaestrosPorMateria = (materiaId) => {
  return axios.get(`${REST_API_BASE_URL}/${materiaId}/maestros`);
};


// En MateriaService.js
export const eliminarMaestroDeMateria = (materiaId, maestroId) => {
  return axios.delete(`${REST_API_BASE_URL}/${materiaId}/maestro/${maestroId}`);
};

export const eliminarAlumnoDeMateria = (materiaId, alumnoId) => {
  return axios.delete(`${REST_API_BASE_URL}/${materiaId}/alumno/${alumnoId}`);
};
  
