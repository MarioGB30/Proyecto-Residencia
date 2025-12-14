import axios from 'axios';

const REST_API_BASE_URL = 'http://localhost:8082/api/actividad-alumno';
const REST_API_BASE_URL_ACTIVIDADES = 'http://localhost:8082/api/actividad';
const REST_API_BASE_URL_ALUMNOS = 'http://localhost:8081/api/alumno';

export const listActividadesAlumno = () => axios.get(REST_API_BASE_URL);

export const crearActividadAlumno = (actividadAlumno) => axios.post(REST_API_BASE_URL, actividadAlumno);

export const obtenerActividadAlumnoPorId = (id) => {
    return axios.get(`${REST_API_BASE_URL}/actividad/${id}`);
};

export const actualizarActividadAlumno = (id, actividadAlumno) => 
    axios.put(`${REST_API_BASE_URL}/${id}`, actividadAlumno);

export const eliminarActividadAlumno = (id) => 
    axios.delete(`${REST_API_BASE_URL}/deleteById/${id}`);

export const obtenerActividades = () => axios.get(REST_API_BASE_URL_ACTIVIDADES);
export const obtenerAlumnos = () => axios.get(REST_API_BASE_URL_ALUMNOS);





/*
export const agregarAlumnoActividad = (alumnoActividad) => {
    if (!alumnoActividad.alumnoId || !alumnoActividad.actividadId || !alumnoActividad.numeroSemana) {
        return Promise.reject(new Error('Se requieren todos los datos del alumno y la actividad'));
    }
    return axios.post(REST_API_BASE_URL, alumnoActividad);
};
*/
export const agregarAlumnoActividad = (alumnoActividad) => {
    if (!alumnoActividad.alumnoId || !alumnoActividad.actividadId) {
        return Promise.reject(new Error('Se requieren el ID del alumno y de la actividad'));
    }
    return axios.post(REST_API_BASE_URL, alumnoActividad);
};

export const eliminarAlumnoActividad = (actividadId, alumnoId) => {
    if (!actividadId || !alumnoId) {
        throw new Error('Se requieren tanto el ID de la actividad como el ID del alumno');
    }
    return axios.delete(`${REST_API_BASE_URL}/actividad/${actividadId}/alumno/${alumnoId}`);
};

export const obtenerAlumnosNoAsignados = (actividadId) =>
    axios.get(`${REST_API_BASE_URL}/no-asignados/${actividadId}`);