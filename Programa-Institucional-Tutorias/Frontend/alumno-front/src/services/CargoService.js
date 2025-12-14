// services/CargoService.js
import axios from 'axios';

const REST_API_BASE_URL = 'http://localhost:8082/api/cargo';

export const listCargos = () => {
    return axios.get(REST_API_BASE_URL);
};

export const getConteoCargo = () => axios.get(`${REST_API_BASE_URL}/count`);

export const crearCargo = (cargo) => {
    return axios.post(REST_API_BASE_URL, cargo);
};

export const obtenerCargoPorId = (cargoId) => {
    return axios.get(`${REST_API_BASE_URL}/findById/${cargoId}`);
};

export const actualizarCargo = (cargoId, cargo) => {
    return axios.put(`${REST_API_BASE_URL}/${cargoId}`, cargo);
};

export const eliminarCargo = (cargoId) => {
    return axios.delete(`${REST_API_BASE_URL}/deleteById/${cargoId}`);
};