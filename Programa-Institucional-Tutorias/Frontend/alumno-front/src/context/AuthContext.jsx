import React, { createContext, useState, useEffect, useCallback, useRef } from 'react';
import { decodeToken, isTokenExpired } from '../utils/jwt';
import AuthService from '../services/AuthService';
import SessionWarningModal from '../components/SessionWarningModal/SessionWarningModal';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [showWarning, setShowWarning] = useState(false);
  
  // Usar useRef para los timers para evitar dependencias circulares
  const warningTimerRef = useRef(null);
  const logoutTimerRef = useRef(null);

  // Configuración de tiempos (en milisegundos)
  const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutos de sesión total
  const WARNING_TIME = 2 * 60 * 1000; // Mostrar advertencia 2 minutos antes
  const WARNING_COUNTDOWN = 120; // 2 minutos en segundos para el countdown

  const initFromStorage = () => {
    const token = localStorage.getItem('authToken');
    const storedTutorId = localStorage.getItem('tutorId');
    if (!token) return;
    if (isTokenExpired(token)) {
      AuthService.setAuthToken(null);
      localStorage.removeItem('authToken');
      return;
    }
    const data = decodeToken(token);
    if (data) {
      const usernameVal = data?.sub || data?.username || null;
      // extract role from several possible token shapes
      let roleVal = null;
      if (typeof data?.role === 'string') roleVal = data.role;
      else if (Array.isArray(data?.roles) && data.roles.length) roleVal = data.roles[0];
      else if (Array.isArray(data?.authorities) && data.authorities.length) {
        const first = data.authorities[0];
        if (typeof first === 'string') roleVal = first;
        else if (first && typeof first.authority === 'string') roleVal = first.authority;
      } else if (data?.authorities && typeof data.authorities === 'string') {
        roleVal = data.authorities;
      }

      // Normalize role: prefer keeping 'ROLE_' prefix if present, otherwise keep as-is
      if (roleVal && typeof roleVal === 'string') roleVal = roleVal;

      const tutorIdVal = storedTutorId || null;
      setUser({ username: usernameVal, role: roleVal, tutorId: tutorIdVal });
      AuthService.setAuthToken(token);
    }
  };

  useEffect(() => {
    initFromStorage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = (token, extraUser) => {
    if (!token) return;
    localStorage.setItem('authToken', token);
    AuthService.setAuthToken(token);
    const data = decodeToken(token);
    const usernameVal = (extraUser && extraUser.username) || data?.sub || data?.username || null;
    const tutorIdVal = (extraUser && extraUser.tutorId) || null;

    // extract role similar to initFromStorage
    let roleVal = (extraUser && extraUser.role) || null;
    if (!roleVal && data) {
      if (typeof data?.role === 'string') roleVal = data.role;
      else if (Array.isArray(data?.roles) && data.roles.length) roleVal = data.roles[0];
      else if (Array.isArray(data?.authorities) && data.authorities.length) {
        const first = data.authorities[0];
        if (typeof first === 'string') roleVal = first;
        else if (first && typeof first.authority === 'string') roleVal = first.authority;
      } else if (data?.authorities && typeof data.authorities === 'string') {
        roleVal = data.authorities;
      }
    }

    if (tutorIdVal) localStorage.setItem('tutorId', tutorIdVal);

    setUser({ username: usernameVal, role: roleVal, tutorId: tutorIdVal });
  };

  const logout = useCallback(() => {
    // Limpiar timers usando refs
    if (warningTimerRef.current) {
      clearTimeout(warningTimerRef.current);
      warningTimerRef.current = null;
    }
    if (logoutTimerRef.current) {
      clearTimeout(logoutTimerRef.current);
      logoutTimerRef.current = null;
    }
    
    localStorage.removeItem('authToken');
    localStorage.removeItem('tutorId');
    localStorage.removeItem('lastActivity');
    AuthService.setAuthToken(null);
    setUser(null);
    setShowWarning(false);
  }, []);

  const resetInactivityTimer = useCallback(() => {
    // Limpiar timers existentes
    if (warningTimerRef.current) {
      clearTimeout(warningTimerRef.current);
      warningTimerRef.current = null;
    }
    if (logoutTimerRef.current) {
      clearTimeout(logoutTimerRef.current);
      logoutTimerRef.current = null;
    }
    setShowWarning(false);

    // Actualizar última actividad
    localStorage.setItem('lastActivity', Date.now().toString());

    // Configurar nuevo timer para mostrar advertencia
    warningTimerRef.current = setTimeout(() => {
      setShowWarning(true);
      
      // Configurar timer para logout automático
      logoutTimerRef.current = setTimeout(() => {
        logout();
      }, WARNING_TIME);
    }, SESSION_TIMEOUT - WARNING_TIME);
  }, [SESSION_TIMEOUT, WARNING_TIME, logout]);

  const handleExtendSession = () => {
    setShowWarning(false);
    resetInactivityTimer();
  };

  const handleLogoutFromModal = () => {
    logout();
  };

  // Monitorear actividad del usuario
  useEffect(() => {
    if (!user) return;

    const events = ['mousedown', 'keydown', 'scroll', 'touchstart', 'click'];
    
    const handleActivity = () => {
      if (!showWarning) {
        resetInactivityTimer();
      }
    };

    // Agregar listeners de eventos
    events.forEach(event => {
      document.addEventListener(event, handleActivity);
    });

    // Iniciar timer al montar
    resetInactivityTimer();

    // Cleanup
    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleActivity);
      });
    };
  }, [user, showWarning, resetInactivityTimer]);

  // Verificar token al cargar
  useEffect(() => {
    const checkTokenExpiration = () => {
      const token = localStorage.getItem('authToken');
      if (token && isTokenExpired(token)) {
        logout();
      }
    };

    // Verificar cada minuto
    const interval = setInterval(checkTokenExpiration, 60000);
    
    return () => clearInterval(interval);
  }, [logout]);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
      <SessionWarningModal
        show={showWarning}
        onExtend={handleExtendSession}
        onLogout={handleLogoutFromModal}
        timeRemaining={WARNING_COUNTDOWN}
      />
    </AuthContext.Provider>
  );
};
