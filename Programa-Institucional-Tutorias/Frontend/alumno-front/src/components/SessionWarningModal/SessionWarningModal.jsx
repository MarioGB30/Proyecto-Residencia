import React, { useEffect, useState } from 'react';
import { AlertTriangle, Clock, RefreshCw } from 'lucide-react';
import './SessionWarningModal.css';

const SessionWarningModal = ({ show, onExtend, onLogout, timeRemaining }) => {
  const [countdown, setCountdown] = useState(timeRemaining);

  useEffect(() => {
    if (show) {
      setCountdown(timeRemaining);
      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [show, timeRemaining]);

  if (!show) return null;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="session-modal-overlay">
      <div className="session-modal">
        <div className="session-modal-icon">
          <AlertTriangle size={48} />
        </div>
        
        <h2 className="session-modal-title">Sesión por Vencer</h2>
        
        <p className="session-modal-message">
          Tu sesión está por expirar por inactividad. ¿Deseas continuar trabajando?
        </p>

        <div className="session-countdown">
          <Clock size={20} />
          <span className="countdown-text">Cerrando sesión en:</span>
          <span className="countdown-timer">{formatTime(countdown)}</span>
        </div>

        <div className="session-modal-actions">
          <button className="btn-extend" onClick={onExtend}>
            <RefreshCw size={18} />
            Extender Sesión
          </button>
          <button className="btn-logout-modal" onClick={onLogout}>
            Cerrar Sesión
          </button>
        </div>

        <p className="session-modal-note">
          Si no realizas ninguna acción, la sesión se cerrará automáticamente.
        </p>
      </div>
    </div>
  );
};

export default SessionWarningModal;
