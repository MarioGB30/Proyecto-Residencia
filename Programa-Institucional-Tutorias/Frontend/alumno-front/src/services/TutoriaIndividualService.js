import axios from "axios";

const API_URL = "http://localhost:8082/api/tutorias-individuales";

class TutoriaIndividualService {
  obtenerPorAlumno(idAlumno) {
    return axios.get(`${API_URL}/alumno/${idAlumno}`);
  }
}

export default new TutoriaIndividualService();
