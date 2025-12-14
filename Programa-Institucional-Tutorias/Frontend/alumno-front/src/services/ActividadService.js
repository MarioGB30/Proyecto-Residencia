import axios from 'axios';

const API_BASE_URL = 'http://localhost:8082/api/actividad';


export const crearActividad = (actividad) => {
    return axios.post(ACTIVIDAD_API_BASE_URL, actividad);
};

export const listActividades = () => {
    return axios.get(`${API_BASE_URL}`);
};

export const getDetallesActividad = (idActividad) => {
    return axios.get(`${API_BASE_URL}/detallesActividad/${idActividad}`);
};





export const createActividadAlumno = (actividadAlumnoData) => {
    return axios.post(API_BASE_URL, actividadAlumnoData);
};

export const getActividadAlumnoById = (id) => {
    return axios.get(`${API_BASE_URL}/${id}`);
};

export const updateActividadAlumno = (id, actividadAlumnoData) => {
    return axios.put(`${API_BASE_URL}/${id}`, actividadAlumnoData);
};

export const deleteActividadAlumno = (id) => {
    return axios.delete(`${API_BASE_URL}/${id}`);
};

export const listActividadesAlumno = () => {
    return axios.get(API_BASE_URL);
};

export const getActividadesByAlumnoId = (alumnoId) => {
    return axios.get(`${API_BASE_URL}/alumno/${alumnoId}`);
};

export const getActividadesByActividadId = (actividadId) => {
    return axios.get(`${API_BASE_URL}/actividad/${actividadId}`);
};









// Actualizar actividad
export const updateActividad = (id, actividadDto) => {
    return axios.put(`${API_BASE_URL}/${id}`, actividadDto);
};

// Eliminar actividad por ID
export const deleteActividad = (id) => {
    // Comprueba tu ActividadController, el endpoint es /deleteById/{id}
    return axios.delete(`${API_BASE_URL}/deleteById/${id}`);
};

// Crear nueva actividad
export const createActividad = (actividadDto) => {
    return axios.post(API_BASE_URL, actividadDto);
};

export const getActividadById = (id) => {
    // Comprueba tu ActividadController, podría ser solo `${API_BASE_URL}/${id}`
    return axios.get(`${API_BASE_URL}/findById/${id}`);
};

// Obtener actividades por tutor ID
export const listActividadesByTutor = (tutorId) => {
    return axios.get(`${API_BASE_URL}/tutor/${tutorId}`);
};

// --- Funciones Relacionadas (Mantenidas de ejemplos anteriores si existen) ---
// (Puedes tener aquí funciones como las de ActividadAlumnoService, etc. si las centralizas)

// Ejemplo: Si tienes ActividadAlumnoService separado, déjalo ahí.
// Si lo pones aquí, sería:
// export const agregarAlumnoActividad = (data) => axios.post(`${API_BASE_URL_ALUMNO}`, data); // Reemplaza URL_ALUMNO
// etc...