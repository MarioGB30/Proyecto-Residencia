import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8082';
const USERS_API = `${API_BASE}/api/users`;
const MAESTROS_API = `${API_BASE}/api/maestro`;

/**
 * Obtener ID del usuario actual desde el token JWT
 */
export const getCurrentUserId = () => {
  const token = localStorage.getItem('authToken');
  if (!token) return null;
  
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    const decoded = JSON.parse(atob(parts[1]));
    // El username está en el campo 'sub'
    return decoded.sub || decoded.username || null;
  } catch (err) {
    return null;
  }
};

// Alias más claro para obtener el username desde el token
export const getCurrentUsername = () => getCurrentUserId();

/**
 * Obtener perfil del usuario actual
 */
export const getCurrentUserProfile = async () => {
  try {
    const username = getCurrentUserId();
    if (!username) throw new Error('No se pudo obtener el username del usuario');
    
    // Obtener todos los usuarios y buscar el que tenga nuestro username
    const response = await axios.get(USERS_API);
    const users = response.data;
    const currentUser = users.find(u => u.username === username);
    
    if (!currentUser) throw new Error('Usuario no encontrado');
    return currentUser;
  } catch (err) {
    throw err;
  }
};

/**
 * Obtener datos del maestro/tutor actual
 */
export const getCurrentMaestroProfile = async (maestroId) => {
  try {
    const response = await axios.get(`${MAESTROS_API}/findById/${maestroId}`);
    return response.data;
  } catch (err) {
    throw err;
  }
};

/**
 * Cambiar contraseña del usuario actual
 */
export const changePassword = async (userId, currentPassword, newPassword) => {
  try {
    // Si userId es un username (string que no es número), obtener primero el usuario
    let userIdNum = userId;
    if (isNaN(userId)) {
      // Es un username, obtener primero el usuario
      const response = await axios.get(USERS_API);
      const users = response.data;
      const currentUser = users.find(u => u.username === userId);
      if (!currentUser) throw new Error('Usuario no encontrado');
      userIdNum = currentUser.id;
    }
    
    const response = await axios.put(
      `${USERS_API}/${userIdNum}/cambiar-contraseña`,
      {
        passwordActual: currentPassword,
        passwordNueva: newPassword
      }
    );
    return response.data;
  } catch (err) {
    throw err;
  }
};

/**
 * Actualizar perfil del usuario (username, email, etc.)
 */
export const updateUserProfile = async (userId, userData) => {
  try {
    const response = await axios.put(`${USERS_API}/${userId}`, userData);
    return response.data;
  } catch (err) {
    throw err;
  }
};

/**
 * Actualizar datos del maestro
 */
export const updateMaestroProfile = async (maestroId, maestroData) => {
  try {
    const response = await axios.put(`${MAESTROS_API}/${maestroId}`, maestroData);
    return response.data;
  } catch (err) {
    throw err;
  }
};
