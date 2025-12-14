import axios from 'axios';

const API_URL = 'http://localhost:8082/api/semestre-actividad';

export const getByNumeroSemestre = (numero) => {
    return axios.get(`${API_URL}/numero-semestre/${numero}`);
};

export const asignarActividadASemestre = (idSemestre, idActividad) =>
  axios.post(`${API_URL}/${idSemestre}/${idActividad}`);
