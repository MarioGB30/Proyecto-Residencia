import { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { obtenerTutoradosPorTutor, actualizarEstadoPorAlumno } from '../../services/TutoriaService';
import { getTutorIdFromToken } from '../../services/ActividadTutorService';
import { AuthContext } from '../../context/AuthContext';
import './ListTutoradosComponent.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const ListTutoradosComponent = () => {
  const [tutorados, setTutorados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('');
  const [downloadingAnexo, setDownloadingAnexo] = useState(false);
  const navigate = useNavigate();
  const authContext = useContext(AuthContext);
  const user = authContext?.user || null;

  useEffect(() => {
    loadTutorados();
  }, []);

  const loadTutorados = async () => {
    try {
      setLoading(true);
      setError(null);
      const tutorId = getTutorIdFromToken();
      if (!tutorId) {
        setError('No se pudo obtener el id del tutor');
        setLoading(false);
        return;
      }
      const response = await obtenerTutoradosPorTutor(tutorId);
      setTutorados(response.data || []);
    } catch (err) {
      setError('Error al cargar los tutorados');
      console.error('❌ Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEstadoChange = async (alumnoId, nuevoEstado) => {
    try {
      await actualizarEstadoPorAlumno(alumnoId, nuevoEstado);
      setTutorados(prev =>
        prev.map(t =>
          t.id === alumnoId ? { ...t, estado: nuevoEstado } : t
        )
      );
    } catch (err) {
      setError('Error al actualizar el estado del tutorado');
    }
  };

  const handleDownloadAnexo = async () => {
    const tutorId = getTutorIdFromToken();
    if (!tutorId) {
      setError('No se pudo obtener el id del tutor');
      return;
    }
    try {
      setError(null);
      setDownloadingAnexo(true);
      const resp = await axios.get(`http://localhost:8082/api/anexo19/generar/${tutorId}`, {
        responseType: 'blob',
      });

      const disposition = resp.headers['content-disposition'] || resp.headers['Content-Disposition'];
      let filename = `Anexo19_Tutor_${tutorId}.docx`;
      if (disposition) {
        const match = /filename\s*=\s*"?([^";]+)/i.exec(disposition);
        if (match && match[1]) filename = match[1];
      }

      const blob = new Blob([resp.data], { type: resp.headers['content-type'] || 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => window.URL.revokeObjectURL(url), 300);
    } catch (err) {
      console.error('Error al descargar Anexo 19', err);
      setError('Error al descargar el Anexo 19');
    } finally {
      setDownloadingAnexo(false);
    }
  };

  const filteredTutorados = tutorados.filter(t => {
    const matchesSearch =
      (t.nombreAlumno && t.nombreAlumno.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (t.apellidosAlumno && t.apellidosAlumno.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (t.numeroControl && t.numeroControl.includes(searchTerm));
    
    const matchesEstado = !filterEstado || t.estado === filterEstado;
    
    return matchesSearch && matchesEstado;
  });

  if (loading) {
    return (
      <div className="tutorados-container">
        <div className="loading-state">
          <i className="bi bi-arrow-clockwise"></i>
          <p>Cargando tutorados...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tutorados-container">
      <div className="list-view-header">
        <h1 className="list-view-title">
          <i className="bi bi-people-fill"></i> Mis Tutorados
        </h1>
        <button
          className="download-anexo-btn"
          onClick={handleDownloadAnexo}
          disabled={downloadingAnexo}
          title="Descargar Anexo 19 (Word)"
        >
          {downloadingAnexo ? (
            <>
              <i className="bi bi-arrow-repeat spin"></i> Generando...
            </>
          ) : (
            <>
              <i className="bi bi-file-earmark-word"></i> Descargar Anexo 19
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="error-message">
          <i className="bi bi-exclamation-triangle-fill"></i> {error}
        </div>
      )}

      <div className="filters-section">
        <div className="search-container">
          <i className="bi bi-search"></i>
          <input
            type="text"
            placeholder="Buscar por nombre, apellido o control..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-estado">
          <label htmlFor="estado-filter">
            <i className="bi bi-funnel"></i> Estado:
          </label>
          <select
            id="estado-filter"
            value={filterEstado}
            onChange={(e) => setFilterEstado(e.target.value)}
            className="filter-select"
          >
            <option value="">Todos</option>
            <option value="PENDIENTE">Pendiente</option>
            <option value="LIBERADO">Liberado</option>
          </select>
        </div>
      </div>

      <div className="data-table-container">
        {filteredTutorados.length === 0 ? (
          <div className="empty-state">
            <i className="bi bi-inbox"></i>
            <p>{searchTerm || filterEstado ? 'No hay tutorados que coincidan con los filtros' : 'No hay tutorados asignados'}</p>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th><i className="bi bi-hash"></i> Control</th>
                <th><i className="bi bi-person"></i> Nombre</th>
                <th><i className="bi bi-person"></i> Apellido</th>
                <th><i className="bi bi-mortarboard"></i> Semestre</th>
                <th><i className="bi bi-book"></i> Carrera</th>
                <th><i className="bi bi-tag"></i> Estado</th>
                <th style={{ textAlign: 'right' }}><i className="bi bi-gear-fill"></i> Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredTutorados.map((tutorado) => (
                <tr key={tutorado.id}>
                  <td>{tutorado.numeroControl || '-'}</td>
                  <td>{tutorado.nombreAlumno || '-'}</td>
                  <td>{tutorado.apellidosAlumno || '-'}</td>
                  <td>{tutorado.semestre || '-'}</td>
                  <td>{tutorado.abreviaturaCarrera || tutorado.nombreCarrera || '-'}</td>
                  <td>
                    <span className={`estado-badge estado-${tutorado.estado?.toLowerCase() || 'pendiente'}`}>
                      {tutorado.estado || 'PENDIENTE'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons-list">
                      <button
                        className="action-btn-list btn-list-details"
                        onClick={() => navigate(`/alumnos/detalles/${tutorado.id}`)}
                        title="Ver Detalles"
                      >
                        <i className="bi bi-eye-fill"></i>
                      </button>
                      {tutorado.estado === 'PENDIENTE' && (
                        <button
                          className="action-btn-list btn-list-success"
                          onClick={() => handleEstadoChange(tutorado.id, 'LIBERADO')}
                          title="Liberar"
                        >
                          <i className="bi bi-check-circle-fill"></i>
                        </button>
                      )}
                      {tutorado.estado === 'LIBERADO' && (
                        <button
                          className="action-btn-list btn-list-warning"
                          onClick={() => handleEstadoChange(tutorado.id, 'PENDIENTE')}
                          title="Marcar Pendiente"
                        >
                          <i className="bi bi-arrow-counterclockwise"></i>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="stats-section">
        <div className="stat-card">
          <i className="bi bi-people"></i>
          <div>
            <p className="stat-label">Total Tutorados</p>
            <p className="stat-value">{tutorados.length}</p>
          </div>
        </div>
        <div className="stat-card">
          <i className="bi bi-hourglass-split"></i>
          <div>
            <p className="stat-label">Pendientes</p>
            <p className="stat-value">{tutorados.filter(t => t.estado === 'PENDIENTE').length}</p>
          </div>
        </div>
        <div className="stat-card">
          <i className="bi bi-check-circle"></i>
          <div>
            <p className="stat-label">Liberados</p>
            <p className="stat-value">{tutorados.filter(t => t.estado === 'LIBERADO').length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListTutoradosComponent;
