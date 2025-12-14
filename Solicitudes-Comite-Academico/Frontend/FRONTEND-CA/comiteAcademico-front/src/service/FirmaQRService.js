import axios from "axios";

const API_URL = "http://localhost:8080/api/firmas";

// Crear firma
export const crearFirma = (firmaData) => axios.post(API_URL, firmaData);

// Actualizar firma
export const actualizarFirma = (idFirma, firmaData) =>
  axios.put(`${API_URL}/${idFirma}`, firmaData);

// Eliminar firma
export const eliminarFirma = (idFirma) =>
  axios.delete(`${API_URL}/${idFirma}`);

// Listar todas las firmas
export const obtenerTodasFirmas = () => axios.get(API_URL);

// Obtener firma por ID
export const obtenerFirmaPorId = (idFirma) =>
  axios.get(`${API_URL}/${idFirma}`);

// Obtener firma por empleado
export const obtenerFirmaPorEmpleado = (idEmpleado) =>
  axios.get(`${API_URL}/empleado/${idEmpleado}`);
