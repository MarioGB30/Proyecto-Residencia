// services/CarreraService.js
// services/CarreraService.js
import axios from 'axios';

const API_URL = 'http://localhost:8080/api/carreras';

// Crear nueva carrera
export const crearCarrera = (carreraData) => axios.post(API_URL, carreraData);

// Obtener todas las carreras
export const listarCarreras = () => axios.get(API_URL);

// Obtener carrera por ID
export const obtenerCarreraPorId = (id) => axios.get(`${API_URL}/${id}`);

// Actualizar carrera
export const actualizarCarrera = (id, carreraData) => axios.put(`${API_URL}/${id}`, carreraData);

// Eliminar carrera
export const eliminarCarrera = (id) => axios.delete(`${API_URL}/${id}`);

// Buscar carreras por nombre (extra)
export const buscarCarrerasPorNombre = (nombre) => axios.get(`${API_URL}/buscar?nombre=${nombre}`);

// Obtener alumnos por carrera
export const obtenerAlumnosPorCarrera = (idCarrera) =>
    axios.get(`${API_URL}/${idCarrera}/alumnos`);



/*
import axios from 'axios';

const API_URL = 'http://localhost:8080/api/carreras';

export const crearCarrera = (carreraData) => axios.post(API_URL, carreraData);
export const listCarreras = () => axios.get(API_URL);
export const obtenerCarreraPorId = (id) => axios.get(`${API_URL}/${id}`);
export const actualizarCarrera = (id, carreraData) => axios.put(`${API_URL}/${id}`, carreraData);
export const eliminarCarrera = (id) => axios.delete(`${API_URL}/${id}`);
export const buscarCarrerasPorNombre = (nombre) => axios.get(`${API_URL}/buscar?nombre=${nombre}`);
*/

















/*
import axios from 'axios';

const API_URL = 'http://localhost:8080/api/carreras';

const CarreraService = {
    // Crear nueva carrera
    crearCarrera: (carreraData) => {
        return axios.post(API_URL, carreraData);
    },

    // Obtener todas las carreras
    listCarreras: () => {
        return axios.get(API_URL);
    },

    // Obtener carrera por ID
    obtenerCarreraPorId: (id) => {
        return axios.get(`${API_URL}/${id}`);
    },

    // Actualizar carrera
    actualizarCarrera: (id, carreraData) => {
        return axios.put(`${API_URL}/${id}`, carreraData);
    },

    // Eliminar carrera
    eliminarCarrera: (id) => {
        return axios.delete(`${API_URL}/${id}`);
    },

    // Buscar carreras por nombre
    buscarCarrerasPorNombre: (nombre) => {
        return axios.get(`${API_URL}/buscar?nombre=${nombre}`);
    }
};

export default CarreraService;
*/