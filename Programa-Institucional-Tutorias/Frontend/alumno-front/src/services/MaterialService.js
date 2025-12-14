import axios from 'axios'

const REST_API_BASE_URL = 'http://localhost:8082/api/material';
//const REST_API_BASE_URL = 'http://192.168.1.78:8081/api/alumno';
//const REST_API_BASE_URL = 'http://localhost:8080/api/alumno';


export const listMateriales = () => axios.get(REST_API_BASE_URL);

export const crearMaterial = (material) => axios.post(REST_API_BASE_URL, material);

export const obtenerMaterialPorId = (id) => {
    return axios.get(`${REST_API_BASE_URL}/findById/${id}`);
};


export const actualizarMaterial = (id, material) => axios.put(`${REST_API_BASE_URL}/${id}`, material);
export const eliminarMaterial = (id) => axios.delete(`${REST_API_BASE_URL}/deleteById/${id}`);

export const getConteoMaterial = () => axios.get(`${REST_API_BASE_URL}/count`);