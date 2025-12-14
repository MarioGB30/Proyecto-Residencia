import axios from 'axios';
const API_URL = 'http://localhost:8082/api/carrera-actividad';

export const getByCarrera = (idCarrera) => {
    return axios.get(`${API_URL}/carrera/${idCarrera}`);
};

export const asignarActividadACarrera = (idCarrera, idActividad) =>
  axios.post(`${API_URL}/asignar/${idCarrera}/${idActividad}`);
