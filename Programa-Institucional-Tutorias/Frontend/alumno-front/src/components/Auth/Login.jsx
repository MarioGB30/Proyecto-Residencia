import React, { useState, useContext } from 'react';
import './login.css';
import { useNavigate } from 'react-router-dom';
import AuthService from '../../services/AuthService';
import { AuthContext } from '../../context/AuthContext';
import { User, Lock, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const authContext = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const resp = await AuthService.login({ username, password });
      // resp expected to contain token and user info
      if (resp && resp.token) {
        // Try to resolve tutorId from backend payload (multiple common shapes)
        const tutorId = resp.idMaestro || resp.maestroId || resp.id_maestro || resp.idMaestro || resp.idTutor || resp.id_tutor || resp.tutorId || resp.id || resp.idUser || resp.id_usuario || resp.userId || null;

        // use AuthContext to set user state and persist token
        authContext.login(resp.token, { username: resp.username || username, role: resp.role, tutorId });
        navigate('/');
      } else {
        setError('Credenciales inválidas');
      }
    } catch (err) {
      setError(err.message || 'Error en autenticación');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-bg-pattern"></div>
      <div className="login-container">
        <div className="login-card">
          <div className="login-card-inner">
            <header className="login-header">
              <div className="brand">
                <div className="brand-logo">
                  <i className='bx bxs-graduation'></i>
                </div>
                <div className="brand-text">
                  <h2>Sistema de Tutorías</h2>
                  <small>Comité Académico</small>
                </div>
              </div>
            </header>

            <div className="login-welcome">
              <h3>Bienvenido de nuevo</h3>
              <p>Ingresa tus credenciales para continuar</p>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="username">Usuario</label>
                <div className="input-with-icon">
                  <User size={18} className="input-icon" />
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    placeholder="Ingresa tu usuario"
                    autoComplete="username"
                  />
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="password">Contraseña</label>
                <div className="input-with-icon">
                  <Lock size={18} className="input-icon" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Ingresa tu contraseña"
                    autoComplete="current-password"
                  />
                  <button 
                    type="button" 
                    className="password-toggle" 
                    onClick={() => setShowPassword(!showPassword)} 
                    aria-label="Mostrar contraseña"
                    tabIndex="-1"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="form-row">
                <label className="remember">
                  <input 
                    type="checkbox" 
                    checked={remember} 
                    onChange={(e) => setRemember(e.target.checked)} 
                  />
                  <span>Recordarme</span>
                </label>
                <a className="forgot-link" href="#" onClick={(e) => e.preventDefault()}>
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              {error && (
                <div className="login-error">
                  <i className='bx bx-error-circle'></i>
                  <span>{error}</span>
                </div>
              )}

              <button className="btn-login" type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Ingresando...
                  </>
                ) : (
                  <>
                    <span>Ingresar</span>
                    <i className='bx bx-right-arrow-alt'></i>
                  </>
                )}
              </button>
            </form>

            <div className="login-footer">
              <p>¿Problemas para ingresar?</p>
              <a href="#" onClick={(e) => e.preventDefault()}>Contacta al comité académico</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
