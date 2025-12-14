import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8082';
const RESOURCE = `${API_BASE}/api/puesto`;

export const listPuestos = () => axios.get(RESOURCE);
export const crearPuesto = (puesto) => axios.post(RESOURCE, puesto);
export const obtenerPuesto = (id) => axios.get(`${RESOURCE}/${id}`);
export const actualizarPuesto = (id, puesto) => axios.put(`${RESOURCE}/${id}`, puesto);
export const eliminarPuesto = (id) => axios.delete(`${RESOURCE}/${id}`);

export const getConteoPuestos = async () => {
  const res = await axios.get(RESOURCE);
  return { data: Array.isArray(res.data) ? res.data.length : 0 };
};

export default { listPuestos, crearPuesto, obtenerPuesto, actualizarPuesto, eliminarPuesto, getConteoPuestos };
