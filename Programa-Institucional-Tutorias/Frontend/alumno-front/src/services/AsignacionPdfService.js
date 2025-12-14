import axios from 'axios';

const REST_API_BASE_URL = 'http://localhost:8082/api/asignacion';

export const descargarPdfDesdeTemplate = async (idAsignacion) => {
    return axios.get(`${REST_API_BASE_URL}/${idAsignacion}/pdf-from-template`, {
        responseType: 'blob', 
    });
};

export default { descargarPdfDesdeTemplate };
