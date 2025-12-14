import React, { useState } from 'react';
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
  ChevronDown
} from 'lucide-react';
import './HeaderComponent.css';

const HeaderComponent = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigation = [
    { name: 'Alumnos', href: '/alumnos', icon: Users },
    { name: 'Empleados', href: '/empleados', icon: User },
    { name: 'Carreras', href: '/carreras', icon: GraduationCap },
    { name: 'Solicitudes', href: '/solicitudes', icon: FileText },
    { name: 'Reuniones', href: '/reuniones', icon: Calendar },
    { name: 'Lineamientos', href: '/lineamientos', icon: BookOpen },
    { name: 'Libros', href: '/libros', icon: BookOpen },
    { name: 'Firmas', href: '/firmas', icon: Settings },
  ];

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
    // Aquí iría la lógica de logout
    console.log('Cerrando sesión...');
    navigate('/');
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
          {navigation.map((item) => {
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
              <span className="user-name">Usuario</span>
              <ChevronDown size={16} className={`chevron ${isUserMenuOpen ? 'rotate' : ''}`} />
            </button>

            {isUserMenuOpen && (
              <div className="user-dropdown">
                <div className="user-info">
                  <p className="user-email">usuario@institucion.edu</p>
                  <p className="user-role">Administrador</p>
                </div>
                <div className="dropdown-divider"></div>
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
            {navigation.map((item) => {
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