import axios from "axios";

const API_URL = "http://localhost:8080/api/puestos-comite"; 
// Asegúrate que este sea el endpoint real en tu backend

// Crear puesto de comité
export const crearPuestoComite = (puestoData) =>
  axios.post(API_URL, puestoData);

// Obtener puesto por ID
export const obtenerPuestoComitePorId = (id) =>
  axios.get(`${API_URL}/${id}`);

// Actualizar puesto
export const actualizarPuestoComite = (id, puestoData) =>
  axios.put(`${API_URL}/${id}`, puestoData);

// Eliminar puesto
export const eliminarPuestoComite = (id) =>
  axios.delete(`${API_URL}/${id}`);

// Listar todos los puestos
export const listarPuestosComite = () => axios.get(API_URL);
