import axios from 'axios';

const REST_API_BASE_URL = 'http://localhost:8082/api/actividad-material';

export const agregarMaterialActividad = (actividadMaterial) => {
    // Validar que los datos necesarios estén presentes
    if (!actividadMaterial.idActividad || !actividadMaterial.idMaterial) {
        return Promise.reject(new Error('Se requieren tanto el ID de la actividad como el ID del material'));
    }
    return axios.post(REST_API_BASE_URL, actividadMaterial);
};
export const eliminarMaterialActividad = (idActividad, idMaterial) => {
    if (!idActividad || !idMaterial) {
        throw new Error('Se requieren tanto el ID de la actividad como el ID del material');
    }
    return axios.delete(`${REST_API_BASE_URL}/${idActividad}/${idMaterial}`);
};

export const obtenerMaterialesNoAsignados = (idActividad) =>
    axios.get(`${REST_API_BASE_URL}/no-asignados/${idActividad}`);