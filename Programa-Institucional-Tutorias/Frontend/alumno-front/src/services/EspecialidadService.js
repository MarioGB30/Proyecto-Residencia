// services/EspecialidadService.js
import axios from 'axios';

const REST_API_BASE_URL = 'http://localhost:8082/api/especialidad';

export const listEspecialidades = () => {
    return axios.get(REST_API_BASE_URL);
};

export const crearEspecialidad = (especialidad) => {
    return axios.post(REST_API_BASE_URL, especialidad);
};

export const obtenerEspecialidadPorId = (especialidadId) => {
    return axios.get(`${REST_API_BASE_URL}/findById/${especialidadId}`);
};

export const actualizarEspecialidad = (especialidadId, especialidad) => {
    return axios.put(`${REST_API_BASE_URL}/${especialidadId}`, especialidad);
};

export const eliminarEspecialidad = (especialidadId) => {
    return axios.delete(`${REST_API_BASE_URL}/deleteById/${especialidadId}`);
};

export const getConteoEspecialidad = () => axios.get(`${REST_API_BASE_URL}/count`);