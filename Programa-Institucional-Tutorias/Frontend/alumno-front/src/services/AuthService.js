import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8082';

const login = async ({ username, password }) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  if (!res.ok) {
    const text = await res.text().catch(() => null);
    throw new Error(text || `HTTP ${res.status}`);
  }

  const data = await res.json();
  // Normalize role information from possible backend shapes
  try {
    if (data) {
      let roleVal = null;
      if (typeof data.role === 'string') roleVal = data.role;
      else if (Array.isArray(data.roles) && data.roles.length) roleVal = data.roles[0];
      else if (Array.isArray(data.authorities) && data.authorities.length) {
        const first = data.authorities[0];
        if (typeof first === 'string') roleVal = first;
        else if (first && typeof first.authority === 'string') roleVal = first.authority;
      } else if (data.authorities && typeof data.authorities === 'string') {
        roleVal = data.authorities;
      }
      if (roleVal && !data.role) data.role = roleVal;
    }
  } catch (e) {
    // non-fatal
    // console.debug('AuthService: role normalization failed', e)
  }
  // Si viene token, configurar axios por defecto para futuras peticiones
  if (data && data.token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
  }
  return data;
};

const logout = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('username');
};

const setAuthToken = (token) => {
  if (token) axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  else delete axios.defaults.headers.common['Authorization'];
};

const getToken = () => localStorage.getItem('authToken');

export default { login, logout, getToken, setAuthToken }; 
