// services/TutoriaService.js
import axios from 'axios';

const REST_API_BASE_URL = 'http://localhost:8082/api/tutorias';
//const ALUMNOS_API_URL = 'http://localhost:8081/api/alumno';

export const obtenerAlumnosNoAsignados = () => {
    //return axios.get(`${ALUMNOS_API_URL}/alumnos/no-asignados`);
    return axios.get(`${REST_API_BASE_URL}/alumnos/no-asignados`);
};

export const asignarTutorados = (tutorId, alumnosIds) => {
    return axios.post(`${REST_API_BASE_URL}/asignar`, {
        tutorId: tutorId,
        alumnosIds: alumnosIds
    });
};

export const obtenerTutoradosPorTutor = (tutorId) => {
    return axios.get(`${REST_API_BASE_URL}/alumnosPorMaestro/${tutorId}`);
};

// Obtener la relación Tutor-Tutorado por maestro y alumno (si existe)
export const obtenerRelacionTutorTutorado = (maestroId, alumnoId) => {
    // Endpoint esperado en backend: GET /api/tutorias/relacion/{maestroId}/{alumnoId}
    return axios.get(`${REST_API_BASE_URL}/relacion/${maestroId}/${alumnoId}`);
};

// services/TutoriaService.js
export const eliminarTutorado = (tutorId, alumnoId) => {
    return axios.delete(`${REST_API_BASE_URL}/eliminar-tutorado/${tutorId}/${alumnoId}`);
};

// Actualiza el estado de la relación tutor-tutorado usando el id del alumno (alumnoId)
export const actualizarEstadoPorAlumno = (alumnoId, nuevoEstado) => {
    // Endpoint esperado: PUT /api/tutorias/estado/{alumnoId} with body { estado: 'LIBERADO' }
    return axios.put(`${REST_API_BASE_URL}/estado/${alumnoId}`, { estado: nuevoEstado });
};
