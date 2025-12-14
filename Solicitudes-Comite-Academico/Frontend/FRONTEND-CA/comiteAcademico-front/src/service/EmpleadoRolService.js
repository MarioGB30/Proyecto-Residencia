import axios from 'axios';

// Base URL del backend Spring Boot
const BASE_URL = 'http://localhost:8080/api/empleado-rol'; // Ajusta el puerto si es necesario

/**
 * Obtener todos los roles asignados a un empleado
 * @param {number} empleadoId 
 * @returns {Promise}
 */
export const obtenerRolesPorEmpleado = (empleadoId) => {
    return axios.get(`${BASE_URL}/empleado/${empleadoId}`);
};

/**
 * Obtener roles que NO están asignados al empleado
 * @param {number} empleadoId 
 * @returns {Promise}
 */
export const obtenerRolesNoAsignados = (empleadoId) => {
    return axios.get(`${BASE_URL}/no-asignados/${empleadoId}`);
};

/**
 * Asignar un rol a un empleado
 * @param {{idEmpleado: number, idRol: number}} data 
 * @returns {Promise}
 */
export const asignarRolEmpleado = (data) => {
    return axios.post(BASE_URL, data);
};

/**
 * Eliminar un rol específico de un empleado
 * @param {number} empleadoId 
 * @param {number} rolId 
 * @returns {Promise}
 */
export const eliminarRolEmpleado = (empleadoId, rolId) => {
    return axios.delete(`${BASE_URL}/${empleadoId}/${rolId}`);
};
