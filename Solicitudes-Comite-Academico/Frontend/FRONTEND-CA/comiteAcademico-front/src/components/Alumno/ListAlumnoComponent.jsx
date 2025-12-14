import React, { useEffect, useState } from "react";
import { listarAlumnos, eliminarAlumno } from "../../service/AlumnoService";
import { useNavigate } from "react-router-dom";
import { 
  Users, 
  UserPlus, 
  RefreshCw, 
  Edit, 
  Trash2, 
  FileText, 
  Eye,
  Mail,
  IdCard,
  GraduationCap,
  Search,
  Filter,
  MoreVertical,
  UserCheck,
  UserX
} from "lucide-react";
import "../../styles/tables.css";
import "../../styles/alumnos.css";

export const ListAlumnoComponent = () => {
  const [alumnos, setAlumnos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [filtros, setFiltros] = useState({
    busqueda: "",
    carrera: ""
  });
  const navigate = useNavigate();

  useEffect(() => {
    cargarAlumnos();
  }, []);

  function cargarAlumnos() {
    setLoading(true);
    listarAlumnos()
      .then((response) => {
        setAlumnos(response.data || []);
      })
      .catch(() => {
        alert("Error al cargar alumnos. Verifique el servidor.");
      })
      .finally(() => setLoading(false));
  }

  function deleteAlumno(id, nombreAlumno) {
    if (window.confirm(`¿Está seguro de eliminar al alumno "${nombreAlumno}"?`)) {
      setDeleteLoading(id);
      eliminarAlumno(id)
        .then(() => {
          alert("Alumno eliminado correctamente");
          cargarAlumnos();
        })
        .catch(() => alert("Error al eliminar alumno."))
        .finally(() => setDeleteLoading(null));
    }
  }

  // Obtener carreras únicas para el filtro
  const carrerasUnicas = [...new Set(alumnos.map(alumno => alumno.carreraNom).filter(Boolean))];
  //const carrerasUnicas = [...new Set(alumnos.map(alumno => alumno.carrera?.nombre).filter(Boolean))];

  const alumnosFiltrados = alumnos.filter(alumno => {
    const coincideBusqueda = !filtros.busqueda || 
      alumno.nombreAlumno?.toLowerCase().includes(filtros.busqueda.toLowerCase()) ||
      alumno.numeroControl?.toLowerCase().includes(filtros.busqueda.toLowerCase()) ||
      alumno.correo?.toLowerCase().includes(filtros.busqueda.toLowerCase());
    
    //const coincideCarrera = !filtros.carrera || alumno.carrera?.nombre === filtros.carrera;
    const coincideCarrera = !filtros.carrera || alumno.carreraNom === filtros.carrera;

    
    return coincideBusqueda && coincideCarrera;
  });

  const estadisticas = {
    total: alumnos.length,
    conCarrera: alumnos.filter(a => a.carreraNom).length,
    sinCarrera: alumnos.filter(a => !a.carreraNom).length
  };

  return (
    <div className="list-container">
      {/* Header */}
      <div className="list-header">
        <div>
          <h2 className="list-title">
            <Users size={32} />
            Gestión de Alumnos
          </h2>
          <p className="list-subtitle">Administra y gestiona los alumnos registrados en el sistema</p>
        </div>
        <div className="header-actions">
          <button
            className="btn btn-secondary"
            onClick={cargarAlumnos}
            disabled={loading}
          >
            <RefreshCw size={18} />
            Actualizar
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/alumnos/nuevo")}
          >
            <UserPlus size={18} />
            Nuevo Alumno
          </button>
        </div>
      </div>

      {/* Estadísticas */}
      <div className="estadisticas-container">
        <div className="estadistica-card">
          <div className="estadistica-icon">
            <Users size={24} />
          </div>
          <div className="estadistica-content">
            <div className="estadistica-numero">{estadisticas.total}</div>
            <div className="estadistica-label">Total Alumnos</div>
          </div>
        </div>
        <div className="estadistica-card">
          <div className="estadistica-icon" style={{color: '#28a745'}}>
            <UserCheck size={24} />
          </div>
          <div className="estadistica-content">
            <div className="estadistica-numero" style={{color: '#28a745'}}>
              {estadisticas.conCarrera}
            </div>
            <div className="estadistica-label">Con Carrera</div>
          </div>
        </div>
        <div className="estadistica-card">
          <div className="estadistica-icon" style={{color: '#ffc107'}}>
            <UserX size={24} />
          </div>
          <div className="estadistica-content">
            <div className="estadistica-numero" style={{color: '#ffc107'}}>
              {estadisticas.sinCarrera}
            </div>
            <div className="estadistica-label">Sin Carrera</div>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="filtros-container">
        <div className="filtros-grid">
          <div className="filtro-group">
            <label className="filtro-label">
              <Search size={16} />
              Buscar alumno
            </label>
            <input
              type="text"
              className="filtro-input"
              placeholder="Buscar por nombre, matrícula o correo..."
              value={filtros.busqueda}
              onChange={(e) => setFiltros(prev => ({...prev, busqueda: e.target.value}))}
            />
          </div>
          <div className="filtro-group">
            <label className="filtro-label">
              <Filter size={16} />
              Filtrar por carrera
            </label>
            <select
              className="filtro-select"
              value={filtros.carrera}
              onChange={(e) => setFiltros(prev => ({...prev, carrera: e.target.value}))}
            >
              <option value="">Todas las carreras</option>
              {carrerasUnicas.map((carrera, index) => (
                <option key={index} value={carrera}>
                  {carrera}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Tabla de Alumnos */}
      <div className="table-responsive">
        {loading ? (
          <div className="loading-state">
            <RefreshCw className="loading-spinner" size={32} />
            <p>Cargando alumnos...</p>
          </div>
        ) : alumnosFiltrados.length === 0 ? (
          <div className="empty-state">
            <Users size={64} />
            <h3>No se encontraron alumnos</h3>
            <p>
              {alumnos.length === 0 
                ? "No hay alumnos registrados en el sistema." 
                : "No hay alumnos que coincidan con los filtros aplicados."}
            </p>
            <button
              className="btn btn-primary"
              onClick={() => navigate("/alumnos/nuevo")}
            >
              <UserPlus size={18} />
              Agregar Primer Alumno
            </button>
          </div>
        ) : (
          <table className="data-table alumnos-table">
            <thead>
              <tr>
                <th>Alumno</th>
                <th>Información Académica</th>
                <th>Contacto</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {alumnosFiltrados.map((alumno) => (
                <tr key={alumno.idAlumno} className="alumno-row">
                  <td>
                    <div className="alumno-info">
                      <div className="alumno-avatar">
                        <Users size={24} />
                      </div>
                      <div className="alumno-details">
                        <div className="alumno-nombre">
                          {alumno.nombreAlumno}
                        </div>
                        <div className="alumno-id">
                          <IdCard size={14} />
                          ID: {alumno.idAlumno}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="academico-info">
                      <div className="academico-item">
                        <strong>Matrícula:</strong>
                        <span className="matricula-badge">{alumno.numeroControl}</span>
                      </div>
                      <div className="academico-item">
                        <strong>Carrera:</strong>
                        <span className={alumno.carreraNom ? "carrera-info" : "carrera-sin-asignar"}>
                          <GraduationCap size={14} />
                          {alumno.carreraNom || "Sin asignar"}
                        </span>
                      </div>
                      <div className="academico-item">
                        <strong>Semestre:</strong>
                        <span>{alumno.semestre || "N/A"}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="contacto-info">
                      <div className="contacto-item">
                        <Mail size={16} />
                        <a href={`mailto:${alumno.correo}`} className="contacto-link">
                          {alumno.correo || "N/A"}
                        </a>
                      </div>
                      <div className="contacto-item">
                        <strong>Teléfono:</strong>
                        <span>{alumno.numeroCelular || "N/A"}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="estado-alumno">
                      <div className={`estado-indicador ${alumno.carreraNom ? 'activo' : 'inactivo'}`}>
                        {alumno.carreraNom ? 'Activo' : 'Incompleto'}
                      </div>
                      <div className="solicitudes-count">
                        <FileText size={14} />
                        {alumno.solicitudes?.length || 0} solicitudes
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="actions-cell alumno-actions">
                      <button
                        className="btn-action btn-view"
                        onClick={() => navigate(`/alumnos/${alumno.idAlumno}`)}
                        title="Ver detalles"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className="btn-action btn-edit"
                        onClick={() => navigate(`/alumnos/editar/${alumno.idAlumno}`)}
                        title="Editar alumno"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        className="btn-action btn-solicitudes"
                        onClick={() => navigate(`/alumnos/${alumno.idAlumno}/solicitudes`)}
                        title="Ver solicitudes"
                      >
                        <FileText size={16} />
                      </button>
                      <button
                        className="btn-action btn-delete"
                        onClick={() => deleteAlumno(alumno.idAlumno, alumno.nombreAlumno)}
                        disabled={deleteLoading === alumno.idAlumno}
                        title="Eliminar alumno"
                      >
                        {deleteLoading === alumno.idAlumno ? (
                          <RefreshCw className="loading-spinner" size={16} />
                        ) : (
                          <Trash2 size={16} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Información del total */}
      {!loading && alumnosFiltrados.length > 0 && (
        <div className="table-footer">
          <div className="table-info">
            <span className="total-count">
              Mostrando {alumnosFiltrados.length} de {alumnos.length} alumnos
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListAlumnoComponent;


{/*  
import React, { useEffect, useState } from "react";
import { listarAlumnos, eliminarAlumno } from "../../service/AlumnoService";
import { useNavigate } from "react-router-dom";
import "../../styles/tables.css";
import "../../styles/colors.css";

export const ListAlumnoComponent = () => {
  const [alumnos, setAlumnos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    cargarAlumnos();
  }, []);

  function cargarAlumnos() {
    setLoading(true);
    listarAlumnos()
      .then((response) => {
        setAlumnos(response.data || []);
      })
      .catch(() => {
        alert("Error al cargar alumnos. Verifique el servidor.");
      })
      .finally(() => setLoading(false));
  }

  function deleteAlumno(id, nombreAlumno) {
    if (window.confirm(`¿Eliminar al alumno "${nombreAlumno}"?`)) {
      setDeleteLoading(id);
      eliminarAlumno(id)
        .then(() => {
          alert("Alumno eliminado correctamente");
          cargarAlumnos();
        })
        .catch(() => alert("Error al eliminar alumno."))
        .finally(() => setDeleteLoading(null));
    }
  }

  return (
    <div className="list-container">
      <div className="list-header">
        <div className="list-title-section">
          <h2 className="list-title">
            <i className="bx bxs-user-detail"></i> Gestión de Alumnos
          </h2>
          <p className="list-subtitle">Administre los alumnos registrados</p>
        </div>

        <div className="list-actions">
          <button
            className="btn-refresh"
            onClick={cargarAlumnos}
            disabled={loading}
          >
            <i className="bx bx-refresh"></i> Actualizar
          </button>
          <button
            className="btn-add"
            onClick={() => navigate("/alumnos/nuevo")}
            disabled={loading}
          >
            <i className="bx bx-plus"></i> Nuevo Alumno
          </button>
        </div>
      </div>

      <div className="data-table-container">
        {loading ? (
          <div className="loading-state">
            <i className="bx bx-loader-alt bx-spin"></i> Cargando alumnos...
          </div>
        ) : alumnos.length === 0 ? (
          <div className="empty-state">
            <i className="bx bx-user-x"></i>
            <h3>No hay alumnos registrados</h3>
            <button
              className="btn-add"
              onClick={() => navigate("/alumnos/formulario")}
            >
              <i className="bx bx-plus"></i> Agregar Primer Alumno
            </button>
          </div>
        ) : (
          <>
            <div className="table-info">
              <span className="total-count">
                <i className="bx bx-stats"></i> Total: {alumnos.length} alumno
                {alumnos.length !== 1 ? "s" : ""}
              </span>
            </div>

            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Matrícula</th>
                  <th>Correo</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {alumnos.map((alumno) => (
                  <tr key={alumno.idAlumno}>
                    <td data-label="ID">
                      <span className="id-badge">#{alumno.idAlumno}</span>
                    </td>
                    <td data-label="Nombre">{alumno.nombreAlumno}</td>
                    <td data-label="Matrícula">{alumno.numeroControl}</td>
                    <td data-label="Correo">{alumno.correo}</td>
                    <td data-label="Acciones">
                      <div className="action-buttons">
                        <button
                          className="action-btn btn-update"
                          onClick={() =>
                            navigate(`/alumnos/editar/${alumno.idAlumno}`)
                          }
                        >
                          <i className="bx bx-edit-alt"></i> Editar
                        </button>
                        <button
                          className="action-btn btn-delete"
                          onClick={() =>
                            deleteAlumno(alumno.idAlumno, alumno.nombreAlumno)
                          }
                          disabled={deleteLoading === alumno.idAlumno}
                        >
                          {deleteLoading === alumno.idAlumno ? (
                            <i className="bx bx-loader-alt bx-spin"></i>
                          ) : (
                            <i className="bx bx-trash"></i>
                          )}
                          {deleteLoading === alumno.idAlumno
                            ? "Eliminando..."
                            : "Eliminar"}
                        </button>
                        <button
                          className="action-btn btn-view"
                          onClick={() =>
                            navigate(`/alumnos/${alumno.idAlumno}/solicitudes`)
                          }
                        >
                          <i className="bx bx-file"></i> Ver Solicitudes
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
};

export default ListAlumnoComponent;
*/}



/*
import React, { useEffect, useState } from "react";
import { listarAlumnos, eliminarAlumno } from "../../service/AlumnoService";
import { useNavigate } from "react-router-dom";
import "../../styles/tables.css";
import "../../styles/colors.css";

export const ListAlumnoComponent = () => {
  const [alumnos, setAlumnos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    cargarAlumnos();
  }, []);

  function cargarAlumnos() {
    setLoading(true);
    listarAlumnos()
      .then((response) => {
        setAlumnos(response.data || []);
      })
      .catch(() => {
        alert("Error al cargar alumnos. Verifique el servidor.");
      })
      .finally(() => setLoading(false));
  }

  function deleteAlumno(id, nombreAlumno) {
    if (window.confirm(`¿Eliminar al alumno "${nombreAlumno}"?`)) {
      setDeleteLoading(id);
      eliminarAlumno(id)
        .then(() => {
          alert("Alumno eliminado correctamente");
          cargarAlumnos();
        })
        .catch(() => alert("Error al eliminar alumno."))
        .finally(() => setDeleteLoading(null));
    }
  }

  return (
    <div className="list-container">
      <div className="list-header">
        <div className="list-title-section">
          <h2 className="list-title">
            <i className="bx bxs-user-detail"></i> Gestión de Alumnos
          </h2>
          <p className="list-subtitle">Administre los alumnos registrados</p>
        </div>

        <div className="list-actions">
          <button
            className="btn-refresh"
            onClick={cargarAlumnos}
            disabled={loading}
          >
            <i className="bx bx-refresh"></i> Actualizar
          </button>
          <button
            className="btn-add"
            onClick={() => navigate("/alumnos/nuevo")}
            disabled={loading}
          >
            <i className="bx bx-plus"></i> Nuevo Alumno
          </button>
        </div>
      </div>

      <div className="data-table-container">
        {loading ? (
          <div className="loading-state">
            <i className="bx bx-loader-alt bx-spin"></i> Cargando alumnos...
          </div>
        ) : alumnos.length === 0 ? (
          <div className="empty-state">
            <i className="bx bx-user-x"></i>
            <h3>No hay alumnos registrados</h3>
            <button
              className="btn-add"
              onClick={() => navigate("/alumnos/formulario")}
            >
              <i className="bx bx-plus"></i> Agregar Primer Alumno
            </button>
          </div>
        ) : (
          <>
            <div className="table-info">
              <span className="total-count">
                <i className="bx bx-stats"></i> Total: {alumnos.length} alumno
                {alumnos.length !== 1 ? "s" : ""}
              </span>
            </div>

            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Matrícula</th>
                  <th>Correo</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {alumnos.map((alumno) => (
                  <tr key={alumno.idAlumno}>
                    <td data-label="ID">
                      <span className="id-badge">#{alumno.idAlumno}</span>
                    </td>
                    <td data-label="Nombre">{alumno.nombreAlumno}</td>
                    <td data-label="Matrícula">{alumno.numeroControl}</td>
                    <td data-label="Correo">{alumno.correo}</td>
                    <td data-label="Acciones">
                      <div className="action-buttons">
                        <button
                          className="action-btn btn-update"
                          onClick={() =>
                            navigate(`/alumnos/editar/${alumno.idAlumno}`)
                          }
                        >
                          <i className="bx bx-edit-alt"></i> Editar
                        </button>
                        <button
                          className="action-btn btn-delete"
                          onClick={() => deleteAlumno(alumno.idAlumno, alumno.nombreAlumno)}
                          disabled={deleteLoading === alumno.idAlumno}
                        >
                          {deleteLoading === alumno.idAlumno ? (
                            <i className="bx bx-loader-alt bx-spin"></i>
                          ) : (
                            <i className="bx bx-trash"></i>
                          )}
                          {deleteLoading === alumno.idAlumno
                            ? "Eliminando..."
                            : "Eliminar"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
};

export default ListAlumnoComponent;
*/
















/*
import React, { useEffect, useState } from 'react';
import { listarAlumnos, eliminarAlumno } from '../../service/AlumnoService';
import { useNavigate } from 'react-router-dom';
//import '../styles/List.css';
import "../../styles/tables.css";
import "../../styles/colors.css";

const ListAlumnoComponent = () => {
  const [alumnos, setAlumnos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    cargarAlumnos();
  }, []);

  const cargarAlumnos = async () => {
    try {
      const response = await listarAlumnos();
      setAlumnos(response.data);
    } catch (error) {
      console.error('Error al cargar alumnos:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Seguro que deseas eliminar este alumno?')) {
      try {
        await eliminarAlumno(id);
        cargarAlumnos();
      } catch (error) {
        console.error('Error al eliminar alumno:', error);
      }
    }
  };

  return (
    <div className="list-container">
      <h2 className="list-title">Lista de Alumnos</h2>
      <button
        className="btn btn-primary"
        onClick={() => navigate('/alumnos/nuevo')}
      >
        + Nuevo Alumno
      </button>
      <table className="list-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Número de Control</th>
            <th>Nombre</th>
            <th>Semestre</th>
            <th>Celular</th>
            <th>Carrera</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {alumnos.map((alumno) => (
            <tr key={alumno.idAlumno}>
              <td>{alumno.idAlumno}</td>
              <td>{alumno.numeroControl}</td>
              <td>{alumno.nombreAlumno}</td>
              <td>{alumno.semestre}</td>
              <td>{alumno.numeroCelular}</td>
              <td>{alumno.carrera?.nombreCarrera}</td>
              <td>
                <button
                  className="btn btn-info"
                  onClick={() => navigate(`/alumnos/${alumno.idAlumno}`)}
                >
                  Ver
                </button>
                <button
                  className="btn btn-warning"
                  onClick={() => navigate(`/alumnos/editar/${alumno.idAlumno}`)}
                >
                  Editar
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(alumno.idAlumno)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListAlumnoComponent;
*/