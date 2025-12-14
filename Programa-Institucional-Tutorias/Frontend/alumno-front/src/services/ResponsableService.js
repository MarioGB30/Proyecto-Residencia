import axios from 'axios'

const REST_API_BASE_URL = 'http://localhost:8082/api/responsable';
//const REST_API_BASE_URL = 'http://192.168.1.78:8081/api/alumno';
//const REST_API_BASE_URL = 'http://localhost:8080/api/alumno';
const REST_API_BASE_URL_CARGOS = 'http://localhost:8082/api/cargo';

export const listResponsables = () => axios.get(REST_API_BASE_URL);

export const crearResponsable = (responsable) => axios.post(REST_API_BASE_URL, responsable);

export const obtenerResponsablePorId = (id) => {
    return axios.get(`${REST_API_BASE_URL}/findById/${id}`);
};



export const actualizarResponsable = (id, responsable) => axios.put(`${REST_API_BASE_URL}/${id}`, responsable);
export const eliminarResponsable = (id) => axios.delete(`${REST_API_BASE_URL}/deleteById/${id}`);


export const obtenerCargos = () => axios.get(REST_API_BASE_URL_CARGOS);

export const getConteoResponsable = () => axios.get(`${REST_API_BASE_URL}/count`);

export const getConteoCargo = () => axios.get(`${REST_API_BASE_URL_CARGOS}/count`);