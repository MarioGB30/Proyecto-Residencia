import axios from 'axios';

const REST_API_BASE_URL = 'http://localhost:8082/api/actividad-responsable';

export const agregarResponsableActividad = (actividadResponsable) => {
    if (!actividadResponsable.idActividad || !actividadResponsable.idResponsable) {
        return Promise.reject(new Error('Se requieren tanto el ID de la actividad como el ID del responsable'));
    }
    return axios.post(REST_API_BASE_URL, actividadResponsable);
};

export const eliminarResponsableActividad = (idActividad, idResponsable) => {
    if (!idActividad || !idResponsable) {
        throw new Error('Se requieren tanto el ID de la actividad como el ID del responsable');
    }
    return axios.delete(`${REST_API_BASE_URL}/${idActividad}/${idResponsable}`);
};

export const obtenerResponsablesNoAsignados = (idActividad) =>
    axios.get(`${REST_API_BASE_URL}/no-asignados/${idActividad}`);