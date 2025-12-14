import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { obtenerAlumnosPorCarrera, obtenerCarreraPorId } from '../../service/CarreraService';
import "../../styles/tables.css";
import "../../styles/colors.css";
import "./AlumnosCarreraComponent.css"; // CSS específico para este componente

export const AlumnosCarreraComponent = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [alumnos, setAlumnos] = useState([]);
    const [carrera, setCarrera] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('alumnos'); // 'detalles' o 'alumnos'

    useEffect(() => {
        cargarDatos();
    }, [id]);

    const cargarDatos = async () => {
        try {
            setLoading(true);
            // Cargar información de la carrera
            const carreraResponse = await obtenerCarreraPorId(id);
            setCarrera(carreraResponse.data);

            // Cargar alumnos de la carrera
            const alumnosResponse = await obtenerAlumnosPorCarrera(id);
            setAlumnos(alumnosResponse.data);
        } catch (error) {
            console.error('Error cargando datos:', error);
            if (error.response?.status === 404) {
                alert('Carrera no encontrada.');
                navigate('/carreras');
            } else {
                alert('Error al cargar los datos de la carrera y alumnos.');
            }
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="carrera-detalles-container">
                <div className="loading-state">
                    <i className='bx bx-loader-alt bx-spin'></i>
                    Cargando información de la carrera...
                </div>
            </div>
        );
    }

    if (!carrera) {
        return (
            <div className="carrera-detalles-container">
                <div className="error-state">
                    <i className='bx bx-error-circle'></i>
                    <h3>Carrera no encontrada</h3>
                    <button
                        className="btn-primary"
                        onClick={() => navigate('/carreras')}
                    >
                        <i className='bx bx-arrow-back'></i> Volver a Carreras
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="carrera-detalles-container">
            {/* Header con información de la carrera */}
            <div className="carrera-header">
                <div className="carrera-info">
                    <h1 className="carrera-title">
                        <i className='bx bxs-graduation'></i>
                        {carrera.nombre}
                    </h1>
                    <div className="carrera-meta">
                        <span className="meta-item">
                            <i className='bx bx-hash'></i>
                            ID: #{carrera.idCarrera}
                        </span>
                        <span className="meta-item">
                            <i className='bx bx-user'></i>
                            {carrera.cantidadAlumnos || 0} Alumno{carrera.cantidadAlumnos !== 1 ? 's' : ''}
                        </span>
                    </div>
                </div>
                
                <div className="header-actions">
                    <button
                        type="button"
                        className="btn-refresh"
                        onClick={cargarDatos}
                        title="Actualizar datos"
                    >
                        <i className='bx bx-refresh'></i>
                    </button>
                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => navigate('/carreras')}
                    >
                        <i className='bx bx-arrow-back'></i> Volver a Carreras
                    </button>
                </div>
            </div>

            {/* Navegación por pestañas */}
            <div className="tabs-navigation">
                <button
                    className={`tab-button ${activeTab === 'detalles' ? 'active' : ''}`}
                    onClick={() => setActiveTab('detalles')}
                >
                    <i className='bx bx-info-circle'></i>
                    Información General
                </button>
                <button
                    className={`tab-button ${activeTab === 'alumnos' ? 'active' : ''}`}
                    onClick={() => setActiveTab('alumnos')}
                >
                    <i className='bx bx-user'></i>
                    Alumnos ({alumnos.length})
                </button>
            </div>

            {/* Contenido de las pestañas */}
            <div className="tab-content">
                {activeTab === 'detalles' && (
                    <div className="detalles-tab">
                        <div className="info-card">
                            <h3>
                                <i className='bx bx-detail'></i>
                                Información de la Carrera
                            </h3>
                            <div className="info-grid">
                                <div className="info-item">
                                    <label>ID de la Carrera:</label>
                                    <span>#{carrera.idCarrera}</span>
                                </div>
                                <div className="info-item">
                                    <label>Nombre:</label>
                                    <span>{carrera.nombre}</span>
                                </div>
                                <div className="info-item">
                                    <label>Total de Alumnos:</label>
                                    <span className={`alumnos-count ${carrera.cantidadAlumnos > 0 ? 'has-alumnos' : 'no-alumnos'}`}>
                                        {carrera.cantidadAlumnos || 0}
                                    </span>
                                </div>
                                <div className="info-item">
                                    <label>Estado:</label>
                                    <span className="status-active">Activa</span>
                                </div>
                            </div>
                        </div>

                        <div className="actions-card">
                            <h3>
                                <i className='bx bx-cog'></i>
                                Acciones Rápidas
                            </h3>
                            <div className="quick-actions">
                                <button
                                    className="action-btn btn-primary"
                                    onClick={() => navigate(`/carreras/formulario/editar/${carrera.idCarrera}`)}
                                >
                                    <i className='bx bx-edit-alt'></i>
                                    Editar Carrera
                                </button>
                                <button
                                    className="action-btn btn-success"
                                    onClick={() => navigate('/alumnos/formulario')}
                                >
                                    <i className='bx bx-user-plus'></i>
                                    Agregar Alumno
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'alumnos' && (
                    <div className="alumnos-tab">
                        <div className="tab-header">
                            <h3>
                                <i className='bx bx-list-ul'></i>
                                Lista de Alumnos
                            </h3>
                            {alumnos.length > 0 && (
                                <span className="badge">
                                    {alumnos.length} alumno{alumnos.length !== 1 ? 's' : ''}
                                </span>
                            )}
                        </div>

                        {alumnos.length === 0 ? (
                            <div className="empty-state">
                                <i className='bx bx-user-x'></i>
                                <h4>No hay alumnos registrados en esta carrera</h4>
                                <p>Actualmente no hay alumnos asociados a esta carrera.</p>
                                <button
                                    className="btn-primary"
                                    onClick={() => navigate('/alumnos/formulario')}
                                >
                                    <i className='bx bx-user-plus'></i> Agregar Primer Alumno
                                </button>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th><i className='bx bx-id-card'></i> N° Control</th>
                                            <th><i className='bx bx-user'></i> Nombre Completo</th>
                                            <th><i className='bx bx-book'></i> Semestre</th>
                                            <th><i className='bx bx-phone'></i> Teléfono</th>
                                            <th><i className='bx bx-cog'></i> Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {alumnos.map((alumno) => (
                                            <tr key={alumno.idAlumno}>
                                                <td data-label="N° Control">
                                                    <strong className="numero-control">{alumno.numeroControl}</strong>
                                                </td>
                                                <td data-label="Nombre">
                                                    <div className="alumno-info">
                                                        <span className="alumno-nombre">{alumno.nombreAlumno}</span>
                                                    </div>
                                                </td>
                                                <td data-label="Semestre">
                                                    <span className={`semestre-badge semestre-${alumno.semestre}`}>
                                                        {alumno.semestre}° Semestre
                                                    </span>
                                                </td>
                                                <td data-label="Teléfono">
                                                    {alumno.numeroCelular ? (
                                                        <a href={`tel:${alumno.numeroCelular}`} className="telefono-link">
                                                            <i className='bx bx-phone'></i>
                                                            {alumno.numeroCelular}
                                                        </a>
                                                    ) : (
                                                        <span className="no-telefono">No especificado</span>
                                                    )}
                                                </td>
                                                <td data-label="Acciones">
                                                    <div className="action-buttons">
                                                        <button
                                                            className="action-btn btn-view"
                                                            onClick={() => navigate(`/alumnos/${alumno.idAlumno}`)}
                                                            title="Ver detalles del alumno"
                                                        >
                                                            <i className='bx bx-show'></i> Ver
                                                        </button>
                                                        <button
                                                            className="action-btn btn-update"
                                                            onClick={() => navigate(`/alumnos/formulario/editar/${alumno.idAlumno}`)}
                                                            title="Editar alumno"
                                                        >
                                                            <i className='bx bx-edit-alt'></i> Editar
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AlumnosCarreraComponent;