import axios from 'axios';

const REST_API_BASE_URL = 'http://localhost:8082/api/actividad-evidencia';

export const agregarEvidenciasActividad = (actividadEvidencia) => 
    axios.post(REST_API_BASE_URL, actividadEvidencia);

export const eliminarEvidenciaActividad = (idActividad, idEvidencia) => {
    if (!idActividad || !idEvidencia) {
        throw new Error('Se requieren tanto el ID de la actividad como el ID de la evidencia');
    }
    return axios.delete(`${REST_API_BASE_URL}/${idActividad}/${idEvidencia}`);
};

export const obtenerEvidenciasNoAsignadas = (idActividad) =>
    axios.get(`${REST_API_BASE_URL}/no-asignadas/${idActividad}`);