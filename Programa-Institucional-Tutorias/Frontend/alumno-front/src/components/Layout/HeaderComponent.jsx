import React, { useState, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  GraduationCap, 
  Users, 
  FileText, 
  Calendar, 
  BookOpen, 
  Settings,
  Menu,
  X,
  User,
  LogOut,
  ChevronDown,
  Home
} from 'lucide-react';
import './HeaderComponent.css';
import { AuthContext } from '../../context/AuthContext';
import { decodeToken } from '../../utils/jwt';

const HeaderComponent = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const usernameStored = localStorage.getItem('username') || 'Usuario';
  const location = useLocation();
  const navigate = useNavigate();
  const authContext = useContext(AuthContext);
  const user = authContext?.user || null;

  const navigation = [
    { name: 'Inicio', href: '/', icon: Home, roles: ['ADMIN', 'TUTOR', 'ROLE_ADMIN', 'ROLE_TUTOR', 'COORDINADOR'] },
    { name: 'Alumnos', href: '/alumnos', icon: Users, roles: ['ADMIN', 'ROLE_ADMIN'] },
    { name: 'Maestros', href: '/maestros', icon: User, roles: ['ADMIN', 'ROLE_ADMIN'] },
    { name: 'Tutores', href: '/maestros/tutores', icon: User, roles: ['ADMIN', 'ROLE_ADMIN', 'COORDINADOR'] },
    { name: 'Aula-Horarios', href: '/aula-horarios', icon: Calendar, roles: ['ADMIN', 'ROLE_ADMIN', 'COORDINADOR'] },
    { name: 'Carreras', href: '/carreras', icon: GraduationCap, roles: ['ADMIN', 'ROLE_ADMIN'] },
    { name: 'Actividades', href: '/actividades', icon: Calendar, roles: ['ADMIN', 'TUTOR', 'ROLE_ADMIN', 'ROLE_TUTOR'] },
    { name: 'Mis Tutorados', href: '/mis-tutorados', icon: Users, roles: ['TUTOR', 'ROLE_TUTOR'] },
    { name: 'Usuarios', href: '/users', icon: Users, roles: ['ADMIN', 'ROLE_ADMIN'] }
  ];

  // Filtrar navegación según el rol del usuario
  const filteredNavigation = navigation.filter(item => {
    if (!item.roles || item.roles.length === 0) return true;
    return item.roles.some(role => role === user?.role);
  });

  const isActiveRoute = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleLogout = () => {
    // Use AuthContext logout to clear token and state
    authContext?.logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo y nombre */}
        <div className="logo-section">
          <Link to="/" className="logo-link">
            <div className="logo">
              <GraduationCap size={32} className="logo-icon" />
            </div>
            <div className="logo-text">
              <h1 className="institution-name">Desarrollo Académico</h1>
              <p className="institution-subtitle">Comité Académico</p>
            </div>
          </Link>
        </div>

        {/* Navegación desktop */}
        <nav className="desktop-nav">
          {filteredNavigation.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`nav-link ${isActiveRoute(item.href) ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* User menu */}
        <div className="user-section">
          <div className="user-menu-container">
            <button 
              className="user-menu-button"
              onClick={toggleUserMenu}
            >
              <div className="user-avatar">
                <User size={20} />
              </div>
              <span className="user-name">{user?.username || usernameStored}</span>
              <ChevronDown size={16} className={`chevron ${isUserMenuOpen ? 'rotate' : ''}`} />
            </button>

            {isUserMenuOpen && (
              <div className="user-dropdown">
                <div className="user-info">
                  <p className="user-email">{user?.username ? `${user.username}@institucion.edu` : 'usuario@institucion.edu'}</p>
                  <p className="user-role">{user?.role || 'Sin rol'}</p>
                </div>
                {/* Debug: show decoded token payload when available */}
                {user && (() => {
                  const token = localStorage.getItem('authToken');
                  const decoded = token ? decodeToken(token) : null;
                  return (
                    <div className="user-token-debug" style={{padding:'8px',fontSize:'11px',whiteSpace:'pre-wrap',maxHeight:'200px',overflow:'auto'}}>
                      <strong>Decoded token:</strong>
                      <pre style={{margin:0}}>{JSON.stringify(decoded, null, 2)}</pre>
                    </div>
                  );
                })()}
                <div className="dropdown-divider"></div>
                <Link to="/mi-perfil" className="dropdown-item" onClick={() => setIsUserMenuOpen(false)}>
                  <User size={16} />
                  <span>Mi Perfil</span>
                </Link>
                <button className="dropdown-item" onClick={handleLogout}>
                  <LogOut size={16} />
                  <span>Cerrar Sesión</span>
                </button>
              </div>
            )}
          </div>

          {/* Botón menú móvil */}
          <button 
            className="mobile-menu-button"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {isMenuOpen && (
        <div className="mobile-nav-overlay">
          <nav className="mobile-nav">
            {filteredNavigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`mobile-nav-link ${isActiveRoute(item.href) ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};

export default HeaderComponent;