import axios from "axios";

const REST_API_BASE_URL = "http://localhost:8082/api/aula-horarios";

export const listarAulaHorarios = () => axios.get(REST_API_BASE_URL);

export const crearAulaHorario = (aulaHorario) =>
  axios.post(REST_API_BASE_URL, aulaHorario);

export const obtenerAulaHorarioPorId = (id) =>
  axios.get(`${REST_API_BASE_URL}/${id}`);

export const actualizarAulaHorario = (id, aulaHorario) =>
  axios.put(`${REST_API_BASE_URL}/${id}`, aulaHorario);

export const eliminarAulaHorario = (id) =>
  axios.delete(`${REST_API_BASE_URL}/${id}`);
