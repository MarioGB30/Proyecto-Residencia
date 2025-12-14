// components/especialidad/ListEspecialidadComponent.jsx
import React, { useEffect, useState } from 'react';
import { listEspecialidades, eliminarEspecialidad } from '../../services/EspecialidadService'; // Verifica ruta
import { useNavigate } from 'react-router-dom';
import './ListEspecialidad.css'; // Importa el CSS específico

export const ListEspecialidadComponent = () => {
    const [especialidades, setEspecialidades] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        cargarEspecialidades();
    }, []);

    function cargarEspecialidades() {
        setLoading(true);
        listEspecialidades()
            .then((response) => {
                setEspecialidades(response.data || []);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error al obtener especialidades:', error);
                setLoading(false);
                // Considera mostrar un error al usuario
            });
    }

    function deleteEspecialidad(id) {
        if (window.confirm('¿Estás seguro de eliminar esta especialidad?')) {
            eliminarEspecialidad(id)
                .then(() => {
                    alert('Especialidad eliminada correctamente');
                    cargarEspecialidades();
                })
                .catch(error => {
                    console.error('Error al eliminar especialidad:', error);
                    alert('Error al eliminar la especialidad.');
                });
        }
    }

    return (
        // Contenedor principal con su clase
        <div className="list-especialidad-container">
            {/* Encabezado con sus clases */}
            <div className="list-especialidad-header">
                <h2 className="list-especialidad-title">
                    {/* Icono para Especialidades */}
                    <i className='bx bxs-award'></i> {/* Alternativa a graduation */}
                    Lista de Especialidades
                </h2>
                <button
                    type="button"
                    className="btn-add-especialidad" // Botón con su clase
                     // Verifica la ruta del formulario
                    onClick={() => navigate('/especialidad/formulario')}
                >
                    <i className='bx bx-plus'></i> Nueva Especialidad
                </button>
            </div>

            {/* Contenedor de la tabla con su clase */}
            <div className="data-table-container">
                {loading ? (
                    <div className="loading-state"> {/* Clase de estado */}
                        <i className='bx bx-loader-alt bx-spin'></i>
                        Cargando especialidades...
                    </div>
                ) : especialidades.length === 0 ? (
                    <div className="empty-state"> {/* Clase de estado */}
                        <i className='bx bx-info-circle'></i>
                        No hay especialidades para mostrar. ¡Añade una nueva!
                    </div>
                ) : (
                    // Tabla y botones con sus clases
                    <table className="data-table">
                        <thead>
                            <tr>
                                {/* Cabeceras opcionalmente con iconos */}
                                <th><i className='bx bx-hash'></i>Id</th>
                                <th><i className='bx bxs-label'></i>Nombre</th>
                                <th><i className='bx bxs-detail'></i>Descripción</th>
                                <th><i className='bx bx-cog'></i>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {especialidades.map((especialidad) => (
                                <tr key={especialidad.idEspecialidad}>
                                    <td data-label="Id">{especialidad.idEspecialidad}</td>
                                    <td data-label="Nombre">{especialidad.nombre}</td>
                                    <td data-label="Descripción">{especialidad.descripcion}</td>
                                    <td data-label="Acciones">
                                        <div className="action-buttons">
                                            <button
                                                className="action-btn btn-update"
                                                // Verifica la ruta de edición
                                                onClick={() => navigate(`/especialidad/formulario/editar/${especialidad.idEspecialidad}`)}
                                                title="Editar Especialidad"
                                            >
                                                <i className='bx bx-edit-alt'></i> Editar
                                            </button>
                                            <button
                                                className="action-btn btn-delete"
                                                onClick={() => deleteEspecialidad(especialidad.idEspecialidad)}
                                                title="Eliminar Especialidad"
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

export default ListEspecialidadComponent;