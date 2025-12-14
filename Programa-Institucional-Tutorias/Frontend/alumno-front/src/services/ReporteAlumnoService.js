// src/services/ReporteAlumnoService.js
import axios from "axios";

const API_URL = "http://localhost:8082/api/detalles-asistencia";

class ReporteAlumnoService {
  obtenerReporte() {
    return axios.get(`${API_URL}/reporte`);
  }

  obtenerPorTutorado(idTutorado) {
    return axios.get(`${API_URL}/tutorado/${idTutorado}`);
  }
  
  obtenerReportePorTutor(idTutor) {
    return axios.get(`${API_URL}/reporteTutor/${idTutor}`);
  }
  
}

export default new ReporteAlumnoService();
