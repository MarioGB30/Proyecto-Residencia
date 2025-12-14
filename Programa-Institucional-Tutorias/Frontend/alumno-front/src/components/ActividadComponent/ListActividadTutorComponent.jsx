import { useEffect, useState } from 'react';
import { listActividadesPorTutor, getTutorIdFromToken } from '../../services/ActividadTutorService';
import { useNavigate } from 'react-router-dom';
import './ListActividad.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const ListActividadTutorComponent = () => {
  const [actividades, setActividades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const tutorId = getTutorIdFromToken();
    console.log('👤 TUTOR ID FOR API CALL:', tutorId);
    if (!tutorId) {
      setError('No se pudo obtener el id del tutor desde el token.');
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    listActividadesPorTutor(tutorId)
      .then((resp) => {
        const data = resp.data;
        if (Array.isArray(data)) setActividades(data);
        else setActividades([]);
      })
      .catch((err) => {
        console.error('Error al cargar actividades del tutor:', err);
        setError('No se pudieron cargar las actividades asignadas.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="list-actividad-container">
        <div className="loading-state">
          <i className="bi bi-arrow-clockwise"></i>
          <p>Cargando actividades...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="list-actividad-container">
      <div className="list-view-header">
        <h1 className="list-view-title">
          <i className="bi bi-calendar-event"></i> Mis Actividades
        </h1>
      </div>

      {error && (
        <div className="error-message">
          <i className="bi bi-exclamation-triangle-fill"></i> {error}
        </div>
      )}

      <div className="data-table-container">
        {actividades.length === 0 ? (
          <div className="empty-state">
            <i className="bi bi-calendar-x"></i>
            <p>No hay actividades asignadas.</p>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th><i className="bi bi-hash"></i> ID</th>
                <th><i className="bi bi-card-heading"></i> Nombre</th>
                <th><i className="bi bi-text-paragraph"></i> Descripción</th>
                <th><i className="bi bi-calendar-date"></i> Fecha / Periodo</th>
                <th style={{ textAlign: 'right' }}><i className="bi bi-gear-fill"></i> Acciones</th>
              </tr>
            </thead>
            <tbody>
              {actividades.map((a) => (
                <tr key={a.idActividad}>
                  <td>{a.idActividad}</td>
                  <td>{a.nombreActividad}</td>
                  <td>{a.descripcionActividad}</td>
                  <td>{a.fecha}</td>
                  <td>
                    <div className="action-buttons-list">
                      <button
                        className="action-btn-list btn-list-details"
                        onClick={() => navigate(`/actividades/detalles/${a.idActividad}`)}
                        title="Ver Detalles"
                      >
                        <i className="bi bi-eye-fill"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ListActividadTutorComponent;
