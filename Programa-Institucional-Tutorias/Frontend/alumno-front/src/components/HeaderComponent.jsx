import React, { useState, useEffect, useRef } from 'react';
import '../HeaderComponent.css'; // Ensure this CSS file exists and styles correctly
import { Link, NavLink, useNavigate } from 'react-router-dom'; // Import NavLink and potentially useNavigate for logout

const HeaderComponent = ({ isSidebarHidden, toggleSidebar }) => {
  // REMOVED: const [activeItem, setActiveItem] = useState('Dashboard'); // No longer needed

  const [isDarkMode, setIsDarkMode] = useState(
    localStorage.getItem('darkMode') === 'true'
  );
  const [isSearchFormVisible, setIsSearchFormVisible] = useState(false);

  const [isProfileMenuVisible, setIsProfileMenuVisible] = useState(false);

  const notificationRef = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate(); // Hook for programmatic navigation (e.g., after logout)

  // --- Effects ---

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationMenuVisible(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileMenuVisible(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // --- Handlers ---

  // REMOVED: handleMenuItemClick - NavLink handles active state via route matching

  const handleThemeToggle = () => {
    setIsDarkMode(prevMode => !prevMode);
  };

  const handleSearchToggle = (e) => {
    if (window.innerWidth < 768) {
      e.preventDefault();
      setIsSearchFormVisible(prev => !prev);
    }
  };

  const handleNotificationToggle = (e) => {
    e.preventDefault();
    setIsNotificationMenuVisible(prev => !prev);
    setIsProfileMenuVisible(false);
  };

  const handleProfileToggle = (e) => {
    e.preventDefault();
    setIsProfileMenuVisible(prev => !prev);
    setIsNotificationMenuVisible(false);
  };

  // --- Logout Handler ---
  const handleLogout = (e) => {
    e.preventDefault(); // Prevent default link behavior
    // Add your actual logout logic here:
    // - Clear authentication tokens/state
    // - Call an API endpoint if necessary
    // - Redirect the user
    // Example redirection:
    // localStorage.removeItem('userToken'); // Example: remove token
    // navigate('/login'); // Redirect to login page
    alert('Logout functionality to be implemented!'); // Placeholder
  };


  // --- Menu Item Data with Paths ---
  const topMenuItems = [
    {
      name: 'Inicio',
      icon: 'bxs-home', // Icono de casa para Inicio/Dashboard
      path: '/'
    },
    {
      name: 'Alumnos',
      icon: 'bxs-user-detail', // Icono más específico para detalles de usuario/alumno
      // Alternativas: 'bxs-id-card', 'bxs-face', 'bxs-graduation'
      path: '/Alumnos'
    },
    {
      name: 'Materias',
      icon: 'bxs-book-bookmark', // Icono de libro/marcador para Materias
      // Alternativas: 'bxs-book', 'bxs-book-content', 'bxs-cabinet'
      path: '/Materias'
    },
    {
      name: 'Actividades',
      icon: 'bxs-calendar-check', // Icono de calendario/check para Actividades
      // Alternativas: 'bxs-calendar-event', 'bxs-notepad', 'bxs-joystick' (si son lúdicas)
      path: '/Actividades'
    },

    {
      name: 'Maestros',
      icon: 'bxs-user', // Icono para representar a alguien que guía/habla (Tutor)
      // Alternativas: 'bxs-group' (si es un grupo), 'bxs-contact', 'bxs-user-pin'
      path: '/Maestros' // La ruta para tutores es correcta
    },
    {
      name: 'Tutores',
      icon: 'bxs-user-voice', // Icono para representar a alguien que guía/habla (Tutor)
      // Alternativas: 'bxs-group' (si es un grupo), 'bxs-contact', 'bxs-user-pin'
      path: '/Maestros/tutores' // La ruta para tutores es correcta
    },
    
  ];

  const bottomMenuItems = [
    { name: 'Settings', icon: 'bxs-cog', hoverEffect: 'bx-spin-hover', path: '/settings' }, // Added path
    { name: 'Logout', icon: 'bx-power-off', hoverEffect: 'bx-burst-hover', isLogout: true }, // No path needed for logout action
  ];

  return (
    <>
      {/* SIDEBAR */}
      <section id="sidebar" className={isSidebarHidden ? 'hide' : ''}>
        {/* Use Link for the brand logo if it should navigate home */}
        <Link to="/" className="brand">
          <i className='bx bxs-smile bx-lg'></i>
          <span className="text">Tutorias</span>
        </Link>
        <ul className="side-menu top">
          {topMenuItems.map((item) => (
            // The 'active' class will now be handled by NavLink based on the route
            <li key={item.name}>
              {/* Replace <a> with <NavLink> */}
              <NavLink
                to={item.path} // Use the path property
                // Apply 'active' class if the route matches
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                <i className={`bx ${item.icon} bx-sm`}></i>
                <span className="text">{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
        <ul className="side-menu bottom">
          {bottomMenuItems.map((item) => (
            <li key={item.name}>
              {item.isLogout ? (
                // Logout remains an <a> or <button> triggering an action
                <a
                  href="#"
                  className='logout'
                  onClick={handleLogout} // Call the logout handler
                >
                  <i className={`bx ${item.icon} bx-sm ${item.hoverEffect || ''}`}></i>
                  <span className="text">{item.name}</span>
                </a>
              ) : (
                // Settings uses NavLink
                <NavLink
                  to={item.path} // Use path for settings
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  <i className={`bx ${item.icon} bx-sm ${item.hoverEffect || ''}`}></i>
                  <span className="text">{item.name}</span>
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </section>
      {/* SIDEBAR */}

      {/* NAVBAR (No changes needed here based on the request) */}
      <nav>
        <i className='bx bx-menu bx-sm' onClick={toggleSidebar}></i>
        <a href="#" className="nav-link">Categories</a>
        <form action="#" className={isSearchFormVisible ? 'show' : ''}>
          <div className="form-input">
            <input type="search" placeholder="Search..." />
            <button type="submit" className="search-btn" onClick={handleSearchToggle}>
              <i className={`bx ${isSearchFormVisible && window.innerWidth < 768 ? 'bx-x' : 'bx-search'}`}></i>
            </button>
          </div>
        </form>

        <input
            type="checkbox"
            className="checkbox"
            id="switch-mode"
            hidden
            checked={isDarkMode}
            onChange={handleThemeToggle}
        />
        <label htmlFor="switch-mode" className="swith-lm">
            <i className="bx bxs-moon"></i>
            <i className="bx bx-sun"></i>
            <div className="ball"></div>
        </label>

{/* 
        <div ref={notificationRef} style={{ position: 'relative' }}>
            <a href="#" className="notification" onClick={handleNotificationToggle}>
                <i className='bx bxs-bell bx-tada-hover'></i>
                <span className="num">8</span>
            </a>
            <div className={`notification-menu ${isNotificationMenuVisible ? 'show' : ''}`}>
                <ul>
                    <li>New message from John</li>
                    <li>Your order has been shipped</li>
                    <li>New comment on your post</li>
                    <li>Update available for your app</li>
                    <li>Reminder: Meeting at 3PM</li>
                </ul>
            </div>
        </div>
*/}
        <div ref={profileRef} style={{ position: 'relative' }}>
            <a href="#" className="profile" onClick={handleProfileToggle}>
                <img src="https://placehold.co/40x40/png" alt="Profile" />
            </a>
            <div className={`profile-menu ${isProfileMenuVisible ? 'show' : ''}`}>
                <ul>
                    {/* These could also be Links/NavLinks if they go to specific routes */}
                    <li><a href="#">My Profile</a></li>
                    <li><a href="#">Settings</a></li>
                    {/* The logout in the profile menu should also call handleLogout */}
                    <li><a href="#" onClick={handleLogout}>Log Out</a></li>
                </ul>
            </div>
        </div>
      </nav>
      {/* NAVBAR */}
    </>
  );
};

export default HeaderComponent;




{/* 
import React from 'react';
import '../HeaderComponent.css'; // Importa el archivo CSS

const HeaderComponent = () => {
    return (
        <header className="header-basic">
            <div className="wrapper">
                <nav>
                    <a href="/">Saludo</a>
                    <a href="/alumnos">Alumnos</a>
                    {/* 
                    <a href="/alumnos/formulario">Formulario Alumnos</a>
                    *
                    <a href="/materias">Materias</a>
                    {/* 
                    <a href="/materias/formulario">Formulario Mate</a>
                    
                    <a href="/maestros">Maestros</a>
                    <a href="/Materiales">Materiales</a>
                    <a href="/Responsables">Responsables</a>
                    <a href="/Evidencias">Evidencias</a>

                    <a href="/Actividades">Actividades</a>

                </nav>
            </div>
        </header>
    );
};

export default HeaderComponent;
*/}