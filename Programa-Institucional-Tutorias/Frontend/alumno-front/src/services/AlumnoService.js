import axios from 'axios'

const REST_API_BASE_URL = 'http://localhost:8082/api/alumno';
//const REST_API_BASE_URL = 'http://localhost:8081/api/alumno';
//const REST_API_BASE_URL = 'http://192.168.1.78:8081/api/alumno';
//const REST_API_BASE_URL = 'http://localhost:8080/api/alumno';


export const listAlumnos = () => axios.get(REST_API_BASE_URL);

export const crearAlumno = (alumno) => axios.post(REST_API_BASE_URL, alumno);

export const obtenerAlumnoPorId = (id) => {
    return axios.get(`${REST_API_BASE_URL}/${id}`);
};


export const actualizarAlumno = (id, alumno) => axios.put(`${REST_API_BASE_URL}/${id}`, alumno);
export const eliminarAlumno = (id) => axios.delete(`${REST_API_BASE_URL}/${id}`);
