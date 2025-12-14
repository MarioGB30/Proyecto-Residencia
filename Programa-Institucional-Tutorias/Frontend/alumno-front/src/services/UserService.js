import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8082';
const API_URL = `${API_BASE}/api/users`;

// Obtener lista de todos los usuarios
export const listUsers = () => {
  return axios.get(API_URL);
};

// Obtener usuario por ID
export const getUserById = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

// Crear nuevo usuario
export const createUser = (userData) => {
  return axios.post(API_URL, userData);
};

// Actualizar usuario
export const updateUser = (id, userData) => {
  return axios.put(`${API_URL}/${id}`, userData);
};

// Eliminar usuario
export const deleteUser = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
