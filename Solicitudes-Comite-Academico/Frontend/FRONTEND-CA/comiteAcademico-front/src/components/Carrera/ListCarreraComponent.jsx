import React, { useEffect, useState } from 'react';
import { listarCarreras, eliminarCarrera } from '../../service/CarreraService';
import { useNavigate } from 'react-router-dom';
import "../../styles/tables.css";
import "../../styles/colors.css";

export const ListCarreraComponent = () => {
    const [carreras, setCarreras] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteLoading, setDeleteLoading] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        cargarCarreras();
    }, []);

    function cargarCarreras() {
        setLoading(true);
        listarCarreras()
            .then((response) => {
                setCarreras(response.data || []);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error al obtener carreras:', error);
                alert('Error al cargar las carreras. Verifique la conexión con el servidor.');
                setLoading(false);
            });
    }

    function deleteCarrera(id, nombre) {
        if (window.confirm(`¿Está seguro de eliminar la carrera "${nombre}"?\n\nEsta acción no se puede deshacer y podría afectar a los alumnos asociados.`)) {
            setDeleteLoading(id);

            eliminarCarrera(id)
                .then(() => {
                    alert('Carrera eliminada correctamente');
                    cargarCarreras();
                })
                .catch(error => {
                    console.error('Error al eliminar carrera:', error);

                    if (error.response) {
                        if (error.response.status === 409) {
                            alert('No se puede eliminar la carrera porque tiene alumnos asociados.');
                        } else if (error.response.status === 404) {
                            alert('La carrera no fue encontrada.');
                        } else {
                            alert(`Error del servidor: ${error.response.status}`);
                        }
                    } else {
                        alert('Error de conexión al eliminar la carrera.');
                    }
                })
                .finally(() => {
                    setDeleteLoading(null);
                });
        }
    }

    function handleRefresh() {
        cargarCarreras();
    }

    return (
        <div className="list-container">
            <div className="list-header">
                <div className="list-title-section">
                    <h2 className="list-title">
                        <i className='bx bxs-graduation'></i>
                        Gestión de Carreras
                    </h2>
                    <p className="list-subtitle">
                        Administre las carreras académicas del sistema
                    </p>
                </div>

                <div className="list-actions">
                    <button
                        type="button"
                        className="btn-refresh"
                        onClick={handleRefresh}
                        disabled={loading}
                        title="Actualizar lista"
                    >
                        <i className='bx bx-refresh'></i>
                        Actualizar
                    </button>
                    <button
                        type="button"
                        className="btn-add"
                        onClick={() => navigate('/carreras/formulario')}
                        disabled={loading}
                    >
                        <i className='bx bx-plus'></i> Nueva Carrera
                    </button>
                </div>
            </div>

            <div className="data-table-container">
                {loading ? (
                    <div className="loading-state">
                        <i className='bx bx-loader-alt bx-spin'></i>
                        Cargando carreras...
                    </div>
                ) : carreras.length === 0 ? (
                    <div className="empty-state">
                        <i className='bx bx-book-open'></i>
                        <h3>No hay carreras registradas</h3>
                        <p>Comience agregando la primera carrera al sistema.</p>
                        <button
                            className="btn-add"
                            onClick={() => navigate('/carreras/formulario')}
                        >
                            <i className='bx bx-plus'></i> Agregar Primera Carrera
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="table-info">
                            <span className="total-count">
                                <i className='bx bx-stats'></i>
                                Total: {carreras.length} carrera{carreras.length !== 1 ? 's' : ''}
                            </span>
                        </div>

                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th width="80px">
                                        <i className='bx bx-hash'></i> ID
                                    </th>
                                    <th>
                                        <i className='bx bxs-book'></i> Nombre de la Carrera
                                    </th>
                                    <th width="150px">
                                        <i className='bx bx-user'></i> Alumnos
                                    </th>
                                    <th width="250px">
                                        <i className='bx bx-cog'></i> Acciones
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {carreras.map((carrera) => (
                                    <tr key={carrera.idCarrera}>
                                        <td data-label="ID">
                                            <span className="id-badge">#{carrera.idCarrera}</span>
                                        </td>
                                        <td data-label="Nombre">
                                            <div className="carrera-info">
                                                <strong>{carrera.nombre}</strong>
                                            </div>
                                        </td>
                                        <td data-label="Alumnos">
                                            <span className={`alumnos-count ${carrera.cantidadAlumnos > 0 ? 'has-alumnos' : 'no-alumnos'}`}>
                                                <i className='bx bx-user'></i>
                                                {carrera.cantidadAlumnos || 0} alumno
                                                {carrera.cantidadAlumnos !== 1 ? 's' : ''}
                                            </span>
                                        </td>
                                        <td data-label="Acciones">
                                            <div className="action-buttons">
                                                <button
                                                    className="action-btn btn-view"
                                                    onClick={() => navigate(`/carreras/${carrera.idCarrera}/alumnos`)}
                                                    title="Ver detalles y alumnos de la carrera"
                                                >
                                                    <i className='bx bx-show'></i> Ver Detalles
                                                </button>
                                                <button
                                                    className="action-btn btn-update"
                                                    onClick={() => navigate(`/carreras/formulario/editar/${carrera.idCarrera}`)}
                                                    title="Editar carrera"
                                                >
                                                    <i className='bx bx-edit-alt'></i> Editar
                                                </button>
                                                <button
                                                    className="action-btn btn-delete"
                                                    onClick={() => deleteCarrera(carrera.idCarrera, carrera.nombre)}
                                                    disabled={deleteLoading === carrera.idCarrera}
                                                    title="Eliminar carrera"
                                                >
                                                    {deleteLoading === carrera.idCarrera ? (
                                                        <i className='bx bx-loader-alt bx-spin'></i>
                                                    ) : (
                                                        <i className='bx bx-trash'></i>
                                                    )}
                                                    {deleteLoading === carrera.idCarrera ? 'Eliminando...' : 'Eliminar'}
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

export default ListCarreraComponent;



/*
import React, { useEffect, useState } from 'react';
//import { listarCarreras, eliminarCarrera } from '../../services/CarreraService';
import { listarCarreras, eliminarCarrera } from '../../service/CarreraService';
import { useNavigate } from 'react-router-dom';
import "../../styles/tables.css";
import "../../styles/colors.css";

export const ListCarreraComponent = () => {
    const [carreras, setCarreras] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteLoading, setDeleteLoading] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        cargarCarreras();
    }, []);

    function cargarCarreras() {
        setLoading(true);
        listarCarreras()
            .then((response) => {
                setCarreras(response.data || []);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error al obtener carreras:', error);
                alert('Error al cargar las carreras. Verifique la conexión con el servidor.');
                setLoading(false);
            });
    }

    function deleteCarrera(id, nombre) {
        if (window.confirm(`¿Está seguro de eliminar la carrera "${nombre}"?\n\nEsta acción no se puede deshacer y podría afectar a los alumnos asociados.`)) {
            setDeleteLoading(id);

            eliminarCarrera(id)
                .then(() => {
                    alert('Carrera eliminada correctamente');
                    cargarCarreras();
                })
                .catch(error => {
                    console.error('Error al eliminar carrera:', error);

                    if (error.response) {
                        if (error.response.status === 409) {
                            alert('No se puede eliminar la carrera porque tiene alumnos asociados.');
                        } else if (error.response.status === 404) {
                            alert('La carrera no fue encontrada.');
                        } else {
                            alert(`Error del servidor: ${error.response.status}`);
                        }
                    } else {
                        alert('Error de conexión al eliminar la carrera.');
                    }
                })
                .finally(() => {
                    setDeleteLoading(null);
                });
        }
    }

    function handleRefresh() {
        cargarCarreras();
    }

    return (
        <div className="list-container">
            <div className="list-header">
                <div className="list-title-section">
                    <h2 className="list-title">
                        <i className='bx bxs-graduation'></i>
                        Gestión de Carreras
                    </h2>
                    <p className="list-subtitle">
                        Administre las carreras académicas del sistema
                    </p>
                </div>

                <div className="list-actions">
                    <button
                        type="button"
                        className="btn-refresh"
                        onClick={handleRefresh}
                        disabled={loading}
                        title="Actualizar lista"
                    >
                        <i className='bx bx-refresh'></i>
                        Actualizar
                    </button>
                    <button
                        type="button"
                        className="btn-add"
                        onClick={() => navigate('/carreras/formulario')}
                        disabled={loading}
                    >
                        <i className='bx bx-plus'></i> Nueva Carrera
                    </button>
                </div>
            </div>

            <div className="data-table-container">
                {loading ? (
                    <div className="loading-state">
                        <i className='bx bx-loader-alt bx-spin'></i>
                        Cargando carreras...
                    </div>
                ) : carreras.length === 0 ? (
                    <div className="empty-state">
                        <i className='bx bx-book-open'></i>
                        <h3>No hay carreras registradas</h3>
                        <p>Comience agregando la primera carrera al sistema.</p>
                        <button
                            className="btn-add"
                            onClick={() => navigate('/carreras/formulario')}
                        >
                            <i className='bx bx-plus'></i> Agregar Primera Carrera
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="table-info">
                            <span className="total-count">
                                <i className='bx bx-stats'></i>
                                Total: {carreras.length} carrera{carreras.length !== 1 ? 's' : ''}
                            </span>
                        </div>

                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th width="80px">
                                        <i className='bx bx-hash'></i> ID
                                    </th>
                                    <th>
                                        <i className='bx bxs-book'></i> Nombre de la Carrera
                                    </th>
                                    <th width="150px">
                                        <i className='bx bx-user'></i> Alumnos
                                    </th>
                                    <th width="200px">
                                        <i className='bx bx-cog'></i> Acciones
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {carreras.map((carrera) => (
                                    <tr key={carrera.idCarrera}>
                                        <td data-label="ID">
                                            <span className="id-badge">#{carrera.idCarrera}</span>
                                        </td>
                                        <td data-label="Nombre">
                                            <div className="carrera-info">
                                                <strong>{carrera.nombre}</strong>
                                            </div>
                                        </td>
                                        <td data-label="Alumnos">
                                            <span className="alumnos-count">
                                                <i className='bx bx-user'></i>
                                                {carrera.alumnos ? carrera.alumnos.length : 0} alumno
                                                {carrera.alumnos && carrera.alumnos.length !== 1 ? 's' : ''}
                                            </span>

                                        </td>
                                        <td data-label="Acciones">
                                            <div className="action-buttons">
                                                <button
                                                    className="action-btn btn-view"
                                                    onClick={() => navigate(`/carreras/${carrera.idCarrera}`)}
                                                    title="Ver detalles"
                                                >
                                                    <i className='bx bx-show'></i> Ver
                                                </button>
                                                <button
                                                    className="action-btn btn-update"
                                                    onClick={() => navigate(`/carreras/formulario/editar/${carrera.idCarrera}`)}
                                                    title="Editar carrera"
                                                >
                                                    <i className='bx bx-edit-alt'></i> Editar
                                                </button>
                                                <button
                                                    className="action-btn btn-delete"
                                                    onClick={() => deleteCarrera(carrera.idCarrera, carrera.nombre)}
                                                    disabled={deleteLoading === carrera.idCarrera}
                                                    title="Eliminar carrera"
                                                >
                                                    {deleteLoading === carrera.idCarrera ? (
                                                        <i className='bx bx-loader-alt bx-spin'></i>
                                                    ) : (
                                                        <i className='bx bx-trash'></i>
                                                    )}
                                                    {deleteLoading === carrera.idCarrera ? 'Eliminando...' : 'Eliminar'}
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

export default ListCarreraComponent;
*/









/*
import React, { useEffect, useState } from 'react';
//import { listCarreras, eliminarCarrera } from '../../services/CarreraService';
import {listCarreras, eliminarCarrera} from '../../service/CarreraService';
import { useNavigate } from 'react-router-dom';
//import '../../styles/tables.css';
//import '../../styles/colors.css';
import '../../styles/tables.css';
import '../../styles/colors.css';

export const ListCarreraComponent = () => {
    const [carreras, setCarreras] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        cargarCarreras();
    }, []);

    function cargarCarreras() {
        setLoading(true);
        listCarreras()
            .then((response) => {
                setCarreras(response.data || []);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error al obtener carreras:', error);
                setLoading(false);
                alert('Error al cargar las carreras');
            });
    }

    function deleteCarrera(id) {
        if (window.confirm('¿Estás seguro de eliminar esta carrera? Esta acción no se puede deshacer.')) {
            eliminarCarrera(id)
                .then(() => {
                    alert('Carrera eliminada correctamente');
                    cargarCarreras();
                })
                .catch(error => {
                    console.error('Error al eliminar carrera:', error);
                    alert('Error al eliminar la carrera. Puede que tenga alumnos asociados.');
                });
        }
    }

    return (
        <div className="list-container">
            <div className="list-header">
                <h2 className="list-title">
                    <i className='bx bxs-graduation'></i>
                    Lista de Carreras
                </h2>
                <button
                    type="button"
                    className="btn-add"
                    onClick={() => navigate('/carreras/formulario')}
                >
                    <i className='bx bx-plus'></i> Nueva Carrera
                </button>
            </div>

            <div className="data-table-container">
                {loading ? (
                    <div className="loading-state">
                        <i className='bx bx-loader-alt bx-spin'></i>
                        Cargando carreras...
                    </div>
                ) : carreras.length === 0 ? (
                    <div className="empty-state">
                        <i className='bx bx-info-circle'></i>
                        No hay carreras registradas. ¡Añade la primera!
                    </div>
                ) : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th><i className='bx bx-hash'></i> ID</th>
                                <th><i className='bx bxs-book'></i> Nombre</th>
                                <th><i className='bx bxs-detail'></i> Descripción</th>
                                <th><i className='bx bxs-time'></i> Duración</th>
                                <th><i className='bx bx-cog'></i> Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {carreras.map((carrera) => (
                                <tr key={carrera.id}>
                                    <td data-label="ID">{carrera.id}</td>
                                    <td data-label="Nombre">
                                        <strong>{carrera.nombre}</strong>
                                    </td>
                                    <td data-label="Descripción">
                                        {carrera.descripcion.length > 100 
                                            ? `${carrera.descripcion.substring(0, 100)}...`
                                            : carrera.descripcion
                                        }
                                    </td>
                                    <td data-label="Duración">
                                        <span className="badge">
                                            {carrera.duracionSemestres} semestres
                                        </span>
                                    </td>
                                    <td data-label="Acciones">
                                        <div className="action-buttons">
                                            <button
                                                className="action-btn btn-update"
                                                onClick={() => navigate(`/carreras/formulario/editar/${carrera.id}`)}
                                                title="Editar Carrera"
                                            >
                                                <i className='bx bx-edit-alt'></i> Editar
                                            </button>
                                            <button
                                                className="action-btn btn-delete"
                                                onClick={() => deleteCarrera(carrera.id)}
                                                title="Eliminar Carrera"
                                            >
                                                <i className='bx bx-trash'></i> Eliminar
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

export default ListCarreraComponent;
*/