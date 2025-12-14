import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createUser, updateUser, getUserById } from '../../services/UserService';
import './UserComponent.css';

const ROLES = [
  { value: 'ADMIN', label: 'Administrador' },
  { value: 'COORDINADOR', label: 'Coordinador' },
  { value: 'TUTOR', label: 'Tutor' },
  { value: 'MAESTRO', label: 'Maestro' },
  { value: 'ALUMNO', label: 'Alumno' }
];

const UserComponent = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'ALUMNO'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (id) {
      setIsEditing(true);
      loadUser();
    }
  }, [id]);

  const loadUser = async () => {
    try {
      setLoading(true);
      const response = await getUserById(id);
      setFormData({
        username: response.data.username,
        password: '',
        role: response.data.role
      });
    } catch (err) {
      setError('Error al cargar el usuario');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      if (!formData.username || !formData.role) {
        setError('Usuario y rol son requeridos');
        return;
      }

      if (!isEditing && !formData.password) {
        setError('Contraseña es requerida para nuevos usuarios');
        return;
      }

      if (isEditing) {
        const updateData = {
          username: formData.username,
          role: formData.role
        };
        if (formData.password) {
          updateData.password = formData.password;
        }
        await updateUser(id, updateData);
      } else {
        await createUser(formData);
      }

      navigate('/users');
    } catch (err) {
      setError(err.response?.data || 'Error al guardar el usuario');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-form-container">
      <div className="form-card">
        <h1 className="form-title">
          {isEditing ? 'Editar Usuario' : 'Crear Nuevo Usuario'}
        </h1>

        {error && (
          <div className="error-message">
            <i className="bi bi-exclamation-circle-fill"></i>
            {typeof error === 'string' ? error : error.message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">
              <i className="bi bi-person-fill"></i> Usuario *
            </label>
            <input
              id="username"
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Ingrese nombre de usuario"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              <i className="bi bi-lock-fill"></i> Contraseña {!isEditing && '*'}
            </label>
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={isEditing ? 'Dejar en blanco para no cambiar' : 'Ingrese contraseña'}
              required={!isEditing}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">
              <i className="bi bi-shield-check"></i> Rol *
            </label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              disabled={loading}
            >
              {ROLES.map(role => (
                <option key={role.value} value={role.value}>
                  {role.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Guardando...' : isEditing ? 'Actualizar' : 'Crear'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/users')}
              disabled={loading}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserComponent;
