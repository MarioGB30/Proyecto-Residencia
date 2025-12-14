import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { getTutorIdFromToken } from '../../services/ActividadTutorService';
import {
  getCurrentUserProfile,
  changePassword,
  updateUserProfile,
  getCurrentUsername
} from '../../services/ProfileService';
import {
  obtenerMaestroPorId,
  actualizarMaestro
} from '../../services/MaestroService';
import './ProfileComponent.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const ProfileComponent = () => {
  const navigate = useNavigate();
  const authContext = useContext(AuthContext);
  const user = authContext?.user || null;

  // Estados para datos
  const [userProfile, setUserProfile] = useState(null);
  const [maestroProfile, setMaestroProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  // Estados para tab activa
  const [activeTab, setActiveTab] = useState('datos');

  // Estados para cambio de contraseña
  const [passwords, setPasswords] = useState({
    actual: '',
    nueva: '',
    confirmar: ''
  });
  const [passwordError, setPasswordError] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);

  // Estados para edición de datos
  const [editMode, setEditMode] = useState(false);
  const [editedMaestro, setEditedMaestro] = useState(null);
  const [editLoading, setEditLoading] = useState(false);

  // Cargar datos del perfil
  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Obtener datos del usuario actual
      const userData = await getCurrentUserProfile();
      setUserProfile(userData);

      // Obtener datos del maestro si es tutor
      const tutorId = getTutorIdFromToken();
      if (tutorId) {
        const response = await obtenerMaestroPorId(tutorId);
        const maestroData = response.data;
        setMaestroProfile(maestroData);
        setEditedMaestro({ ...maestroData });
      }
    } catch (err) {
      console.error('Error cargando perfil:', err);
      setError(err.response?.data?.message || 'Error al cargar el perfil');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePasswordClick = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setSuccessMessage('');

    // Validaciones
    if (!passwords.actual) {
      setPasswordError('Ingresa tu contraseña actual');
      return;
    }
    if (!passwords.nueva) {
      setPasswordError('Ingresa una nueva contraseña');
      return;
    }
    if (passwords.nueva.length < 6) {
      setPasswordError('La nueva contraseña debe tener al menos 6 caracteres');
      return;
    }
    if (passwords.nueva !== passwords.confirmar) {
      setPasswordError('Las contraseñas no coinciden');
      return;
    }
    if (passwords.actual === passwords.nueva) {
      setPasswordError('La nueva contraseña debe ser diferente a la actual');
      return;
    }

    try {
      setPasswordLoading(true);
      const username = getCurrentUsername();
      await changePassword(username, passwords.actual, passwords.nueva);
      
      setSuccessMessage('Contraseña cambiada correctamente');
      setPasswords({ actual: '', nueva: '', confirmar: '' });
      
      setTimeout(() => {
        setSuccessMessage('');
        authContext?.logout();
        navigate('/login');
      }, 2000);
    } catch (err) {
      setPasswordError(err.response?.data?.message || 'Error al cambiar la contraseña');
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    try {
      setEditLoading(true);

      // Actualizar datos del maestro
      if (editedMaestro && maestroProfile) {
        await actualizarMaestro(maestroProfile.idMaestro, editedMaestro);
      }

      setEditMode(false);
      setSuccessMessage('Perfil actualizado correctamente');
      
      setTimeout(() => {
        loadProfileData();
        setSuccessMessage('');
      }, 1500);
    } catch (err) {
      console.error('Error al guardar:', err);
      setError(err.response?.data?.message || 'Error al actualizar el perfil');
    } finally {
      setEditLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading-state">
          <i className="bi bi-arrow-clockwise"></i>
          <p>Cargando perfil...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1 className="profile-title">
          <i className="bi bi-person-circle"></i> Mi Perfil
        </h1>
        <p className="profile-subtitle">Gestiona tu cuenta y información personal</p>
      </div>

      {error && (
        <div className="alert alert-error">
          <i className="bi bi-exclamation-triangle-fill"></i> {error}
        </div>
      )}

      {successMessage && (
        <div className="alert alert-success">
          <i className="bi bi-check-circle-fill"></i> {successMessage}
        </div>
      )}

      <div className="profile-content">
        <div className="tabs-container">
          <div className="tabs-header">
            <button
              className={`tab-btn ${activeTab === 'datos' ? 'active' : ''}`}
              onClick={() => setActiveTab('datos')}
            >
              <i className="bi bi-person-fill"></i> Datos Personales
            </button>
            <button
              className={`tab-btn ${activeTab === 'usuario' ? 'active' : ''}`}
              onClick={() => setActiveTab('usuario')}
            >
              <i className="bi bi-shield-lock"></i> Usuario y Contraseña
            </button>
          </div>

          {/* TAB: Datos Personales */}
          {activeTab === 'datos' && maestroProfile && (
            <div className="tab-content">
              <form className="profile-form">
                <div className="form-section">
                  <h3>Información Personal</h3>
                  
                  {editMode ? (
                    <>
                      <div className="form-group">
                        <label htmlFor="nombre">Nombre</label>
                        <input
                          id="nombre"
                          type="text"
                          className="form-input"
                          value={editedMaestro?.nombre || ''}
                          onChange={(e) => setEditedMaestro({...editedMaestro, nombre: e.target.value})}
                        />
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label htmlFor="clave">Clave de Maestro</label>
                          <input
                            id="clave"
                            type="text"
                            className="form-input"
                            value={editedMaestro?.claveMaestro || ''}
                            disabled
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="rfc">RFC</label>
                          <input
                            id="rfc"
                            type="text"
                            className="form-input"
                            value={editedMaestro?.rfc || ''}
                            onChange={(e) => setEditedMaestro({...editedMaestro, rfc: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="sexo">Sexo</label>
                        <select
                          id="sexo"
                          className="form-input"
                          value={editedMaestro?.sexo || ''}
                          onChange={(e) => setEditedMaestro({...editedMaestro, sexo: e.target.value})}
                        >
                          <option value="">Seleccionar...</option>
                          <option value="MASCULINO">Masculino</option>
                          <option value="FEMENINO">Femenino</option>
                          <option value="OTRO">Otro</option>
                        </select>
                      </div>

                      <div className="form-actions">
                        <button
                          type="submit"
                          className="btn btn-primary"
                          onClick={handleSaveProfile}
                          disabled={editLoading}
                        >
                          <i className="bi bi-check-lg"></i> Guardar Cambios
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => {
                            setEditMode(false);
                            setEditedMaestro({ ...maestroProfile });
                          }}
                        >
                          <i className="bi bi-x-lg"></i> Cancelar
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="info-grid">
                        <div className="info-item">
                          <label>Nombre</label>
                          <p>{maestroProfile.nombre || '-'}</p>
                        </div>
                        <div className="info-item">
                          <label>Clave de Maestro</label>
                          <p className="clave-badge">{maestroProfile.claveMaestro || '-'}</p>
                        </div>
                        <div className="info-item">
                          <label>RFC</label>
                          <p>{maestroProfile.rfc || '-'}</p>
                        </div>
                        <div className="info-item">
                          <label>Sexo</label>
                          <p>{maestroProfile.sexo || '-'}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-outline-primary"
                        onClick={() => setEditMode(true)}
                      >
                        <i className="bi bi-pencil-fill"></i> Editar Información
                      </button>
                    </>
                  )}
                </div>
              </form>
            </div>
          )}

          {/* TAB: Usuario y Contraseña */}
          {activeTab === 'usuario' && (
            <div className="tab-content">
              <form className="profile-form" onSubmit={handleChangePasswordClick}>
                <div className="form-section">
                  <h3>Cambiar Contraseña</h3>
                  <p className="form-description">
                    Por seguridad, ingresa tu contraseña actual y la nueva contraseña
                  </p>

                  {passwordError && (
                    <div className="alert alert-error" style={{ marginBottom: '20px' }}>
                      <i className="bi bi-exclamation-triangle-fill"></i> {passwordError}
                    </div>
                  )}

                  <div className="form-group">
                    <label htmlFor="passwordActual">Contraseña Actual</label>
                    <div className="password-input-group">
                      <input
                        id="passwordActual"
                        type="password"
                        className="form-input"
                        placeholder="Ingresa tu contraseña actual"
                        value={passwords.actual}
                        onChange={(e) => setPasswords({ ...passwords, actual: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="passwordNueva">Nueva Contraseña</label>
                    <div className="password-input-group">
                      <input
                        id="passwordNueva"
                        type="password"
                        className="form-input"
                        placeholder="Ingresa tu nueva contraseña"
                        value={passwords.nueva}
                        onChange={(e) => setPasswords({ ...passwords, nueva: e.target.value })}
                      />
                      <small className="form-hint">Mínimo 6 caracteres</small>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="passwordConfirm">Confirmar Contraseña</label>
                    <div className="password-input-group">
                      <input
                        id="passwordConfirm"
                        type="password"
                        className="form-input"
                        placeholder="Confirma tu nueva contraseña"
                        value={passwords.confirmar}
                        onChange={(e) => setPasswords({ ...passwords, confirmar: e.target.value })}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={passwordLoading}
                  >
                    {passwordLoading ? (
                      <>
                        <i className="bi bi-arrow-clockwise"></i> Cambiando...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-shield-check"></i> Cambiar Contraseña
                      </>
                    )}
                  </button>

                  <div className="password-tips">
                    <h4><i className="bi bi-lightbulb-fill"></i> Consejos de seguridad</h4>
                    <ul>
                      <li>Usa contraseñas de al menos 8 caracteres</li>
                      <li>Mezcla mayúsculas, minúsculas, números y símbolos</li>
                      <li>No compartas tu contraseña con nadie</li>
                      <li>Cambia tu contraseña regularmente</li>
                    </ul>
                  </div>
                </div>
              </form>

              <div className="form-section">
                <h3>Información de Usuario</h3>
                {userProfile && (
                  <div className="info-grid">
                    <div className="info-item">
                      <label>Nombre de Usuario</label>
                      <p className="username-display">{userProfile.username}</p>
                    </div>
                    <div className="info-item">
                      <label>Rol</label>
                      <p>
                        <span className={`role-badge role-${userProfile.role?.toLowerCase()}`}>
                          {userProfile.role}
                        </span>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileComponent;
