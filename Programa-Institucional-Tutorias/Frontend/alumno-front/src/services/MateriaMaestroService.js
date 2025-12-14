import axios from 'axios';

const REST_API_BASE_URL = 'http://localhost:8080/api/materia';

// Función para asignar un maestro a una materia
export const asignarMaestroMateria = (datos) => {
    if (!datos.maestroId || !datos.materiaId) {
        return Promise.reject(new Error('Se requieren tanto el ID del maestro como el ID de la materia'));
    }
    return axios.post(`${REST_API_BASE_URL}/asignarMaestro`, datos);
};

// Función para obtener maestros no asignados a una materia específica
export const obtenerMaestrosNoAsignados = (materiaId) => {
    if (!materiaId) {
        return Promise.reject(new Error('Se requiere el ID de la materia'));
    }
    return axios.get(`${REST_API_BASE_URL}/${materiaId}/maestros-no-asignados`);
};

// Función para eliminar la asignación de un maestro a una materia
export const eliminarMaestroMateria = (materiaId, maestroId) => {
    if (!materiaId || !maestroId) {
        return Promise.reject(new Error('Se requieren tanto el ID de la materia como el ID del maestro'));
    }
    return axios.delete(`${REST_API_BASE_URL}/${materiaId}/maestro/${maestroId}`);
};

// Función para obtener todos los maestros asignados a una materia
export const obtenerMaestrosDeMateria = (materiaId) => {
    if (!materiaId) {
        return Promise.reject(new Error('Se requiere el ID de la materia'));
    }
    return axios.get(`${REST_API_BASE_URL}/${materiaId}/maestros`);
};

// Función para verificar si un maestro está asignado a una materia
export const verificarAsignacionMaestro = (materiaId, maestroId) => {
    if (!materiaId || !maestroId) {
        return Promise.reject(new Error('Se requieren tanto el ID de la materia como el ID del maestro'));
    }
    return axios.get(`${REST_API_BASE_URL}/${materiaId}/maestro/${maestroId}/verificar`);
};