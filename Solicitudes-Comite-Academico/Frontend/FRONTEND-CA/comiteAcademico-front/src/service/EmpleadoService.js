import axios from "axios";

const API_URL = "http://localhost:8080/api/empleados";

// Crear empleado (y su usuario)
export const crearEmpleado = (empleadoData) =>
  axios.post(API_URL, empleadoData);

// Obtener empleado por ID
export const obtenerEmpleadoPorId = (id) =>
  axios.get(`${API_URL}/${id}`);

// Actualizar empleado
export const actualizarEmpleado = (id, empleadoData) =>
  axios.put(`${API_URL}/${id}`, empleadoData);

// Eliminar empleado
export const eliminarEmpleado = (id) =>
  axios.delete(`${API_URL}/${id}`);

// Listar todos los empleados
export const listarEmpleados = () => axios.get(API_URL);

// Buscar empleado por claveEmpleado
export const buscarPorClaveEmpleado = (claveEmpleado) =>
  axios.get(`${API_URL}/buscar?claveEmpleado=${claveEmpleado}`);
