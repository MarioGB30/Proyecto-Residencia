import axios from 'axios';

const BASE = 'http://localhost:8082/api/listas-asistencia';

export const obtenerListasPorActividad = (actividadId) => {
  return axios.get(`${BASE}/actividad/${actividadId}`);
};

export const crearListaAsistencia = (lista) => {
  return axios.post(BASE, lista);
};

export const eliminarListaAsistencia = (id) => {
  return axios.delete(`${BASE}/${id}`);
};

export default { obtenerListasPorActividad };
