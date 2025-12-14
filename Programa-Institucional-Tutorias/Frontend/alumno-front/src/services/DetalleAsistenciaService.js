import axios from 'axios';

const BASE_URL = 'http://localhost:8082/api/detalles-asistencia';

export const obtenerDetallesPorLista = (idLista) => {
  return axios.get(`${BASE_URL}/lista/${idLista}`);
};

// Guarda o actualiza un detalle de asistencia (el controlador existente acepta POST para guardar)
export const guardarDetalleAsistencia = (detalleDto) => {
  return axios.post(BASE_URL, detalleDto);
};

// Actualiza solamente el campo 'asistencia' usando un endpoint específico
export const actualizarAsistencia = (idDetalle, asistencia) => {
  return axios.put(`${BASE_URL}/${idDetalle}/asistencia`, { asistencia });
};

export default {
  obtenerDetallesPorLista,
  guardarDetalleAsistencia
  , actualizarAsistencia
};
