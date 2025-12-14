import axios from 'axios'

const REST_API_BASE_URL = 'http://localhost:8082/api/maestro';
//const REST_API_BASE_URL = 'http://192.168.1.78:8081/api/alumno';
//const REST_API_BASE_URL = 'http://localhost:8080/api/alumno';
const REST_API_BASE_URL_ESPECIALIDADES = 'http://localhost:8082/api/especialidad';

export const listMaestros = () => axios.get(REST_API_BASE_URL);

export const crearMaestro = (alumno) => axios.post(REST_API_BASE_URL, alumno);

export const obtenerMaestroPorId = (id) => {
    return axios.get(`${REST_API_BASE_URL}/findById/${id}`);
};

export const obtenerMaestroPorClave = (claveMaestro) => {
    return axios.get(`${REST_API_BASE_URL}/findByClave/${claveMaestro}`);
};


export const actualizarMaestro = (id, maestro) => axios.put(`${REST_API_BASE_URL}/${id}`, maestro);
export const eliminarMaestro = (id) => axios.delete(`${REST_API_BASE_URL}/deleteById/${id}`);


export const obtenerEspecialidades = () => axios.get(REST_API_BASE_URL_ESPECIALIDADES);


// Nuevo método específico para obtener tutores
export const listMaestrosTutores = () => {
    return listMaestros().then(response => {
        return {
            ...response,
            data: response.data.filter(maestro => maestro.esTutor)
        };
    });
};