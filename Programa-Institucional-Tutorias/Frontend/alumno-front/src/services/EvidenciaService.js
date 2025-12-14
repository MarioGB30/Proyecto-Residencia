import axios from 'axios'

const REST_API_BASE_URL = 'http://localhost:8082/api/evidencia';
//const REST_API_BASE_URL = 'http://192.168.1.78:8081/api/alumno';
//const REST_API_BASE_URL = 'http://localhost:8080/api/alumno';


export const listEvidencias = () => axios.get(REST_API_BASE_URL);

export const crearEvidencia = (material) => axios.post(REST_API_BASE_URL, material);

export const obtenerEvidencialPorId = (id) => {
    return axios.get(`${REST_API_BASE_URL}/findById/${id}`);
};


export const actualizarEvidencia = (id, evidencia) => axios.put(`${REST_API_BASE_URL}/${id}`, evidencia);
export const eliminarEvidencia = (id) => axios.delete(`${REST_API_BASE_URL}/deleteById/${id}`);

export const getConteoEvidencia = () => axios.get(`${REST_API_BASE_URL}/count`);