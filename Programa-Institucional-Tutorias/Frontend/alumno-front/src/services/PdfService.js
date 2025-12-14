// services/PdfService.js
import axios from 'axios';

const REST_API_BASE_URL = 'http://localhost:8082/api/listas-asistencia';

export const descargarPdfDesdeTemplate = async (idListaAsistencia) => {
    return axios.get(`${REST_API_BASE_URL}/${idListaAsistencia}/pdf-from-template`, {
        responseType: 'blob', 
    });
};
