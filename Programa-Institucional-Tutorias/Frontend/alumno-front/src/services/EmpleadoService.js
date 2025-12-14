import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8082';
const RESOURCE = `${API_BASE}/api/empleado`;

export const listEmpleados = () => axios.get(RESOURCE);
export const crearEmpleado = (empleado) => axios.post(RESOURCE, empleado);
export const obtenerEmpleado = (id) => axios.get(`${RESOURCE}/${id}`);
export const actualizarEmpleado = (id, empleado) => axios.put(`${RESOURCE}/${id}`, empleado);
export const eliminarEmpleado = (id) => axios.delete(`${RESOURCE}/${id}`);

export const getConteoEmpleados = async () => {
  const res = await axios.get(RESOURCE);
  return { data: Array.isArray(res.data) ? res.data.length : 0 };
};

export default { listEmpleados, crearEmpleado, obtenerEmpleado, actualizarEmpleado, eliminarEmpleado, getConteoEmpleados };
