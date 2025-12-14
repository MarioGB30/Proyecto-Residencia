import axios from 'axios';
import { decodeToken } from '../utils/jwt';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8082';

// Devuelve actividades visibles para el tutor (según carreras de sus tutorados)
export const listActividadesPorTutor = async (tutorId) => {
  if (!tutorId) throw new Error('Tutor id requerido');
  return axios.get(`${API_BASE}/api/actividad/tutor/${tutorId}`);
};

// Intenta resolver id del tutor desde el token almacenado
export const getTutorIdFromToken = () => {
  const storedTutorId = localStorage.getItem('tutorId');
  if (storedTutorId) return storedTutorId;

  const token = localStorage.getItem('authToken');
  if (!token) return null;
  const data = decodeToken(token) || {};
  const resolved = (
    data.id ||
    data.userId ||
    data.idUser ||
    data.id_usuario ||
    data.idMaestro ||
    data.id_maestro ||
    data.maestroId ||
    data.idTutor ||
    data.tutorId ||
    data.id_tutor ||
    null
  );
  return resolved;
};
