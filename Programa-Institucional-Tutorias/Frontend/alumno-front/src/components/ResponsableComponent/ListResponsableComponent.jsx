import React, { useEffect, useState } from 'react';
import { listResponsables, eliminarResponsable } from '../../services/ResponsableService';
import { useNavigate } from 'react-router-dom';
import './ListResponsable.css'; // Importa los nuevos estilos

export const ListResponsableComponent = () => {
    const [responsables, setResponsables] = useState([]); // Renombrado para claridad
    const [loading, setLoading] = useState(true); // Estado de carga
    const navigate = useNavigate();

    useEffect(() => {
        cargarResponsables();
    }, []);

    function cargarResponsables() {
        setLoading(true); // Inicia carga
        listResponsables()
            .then((response) => {
                setResponsables(response.data || []); // Asegura array
                setLoading(false); // Finaliza carga
            })
            .catch((error) => {
                console.error("Error fetching responsables:", error);
                setLoading(false); // Finaliza carga con error
                // Considera mostrar mensaje de error
            });
    }

    function deleteResponsable(id) {
        if (window.confirm("¿Estás seguro de eliminar este responsable?")) {
            eliminarResponsable(id)
                .then(() => {
                    alert("Responsable eliminado correctamente");
                    cargarResponsables(); // Recargar la lista
                })
                .catch(error => {
                    console.error("Error eliminando responsable:", error);
                    alert("Error al eliminar el responsable.");
                });
        }
    }

    return (
        <div className="list-responsable-container"> {/* Contenedor principal */}
            {/* Encabezado */}
            <div className="list-responsable-header">
                <h2 className="list-responsable-title">
                    {/* Icono para Responsables */}
                    <i className='bx bxs-user-account'></i>
                    Lista de Responsables
                </h2>
                <button
                    type="button"
                    className="btn-add-responsable" // Clase específica del botón
                    onClick={() => navigate('/Responsable/formulario')}
                >
                    <i className='bx bx-plus'></i> Nuevo Responsable
                </button>
            </div>

            {/* Contenedor de la tabla */}
            <div className="data-table-container">
                {loading ? (
                    <div className="loading-state">
                        <i className='bx bx-loader-alt bx-spin'></i>
                        Cargando responsables...
                    </div>
                ) : responsables.length === 0 ? (
                    <div className="empty-state">
                        <i className='bx bx-info-circle'></i>
                        No hay responsables registrados. ¡Añade uno nuevo!
                    </div>
                ) : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                {/* Iconos opcionales en cabeceras */}
                                <th><i className='bx bx-hash'></i>Id</th>
                                <th><i className='bx bxs-user'></i>Nombre</th>
                                <th><i className='bx bxs-briefcase-alt'></i>Cargo</th>
                                <th><i className='bx bx-cog'></i>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {responsables.map((responsable) => (
                                <tr key={responsable.idResponsable}>
                                    <td data-label="Id">{responsable.idResponsable}</td>
                                    <td data-label="Nombre">{responsable.nombreResponsable}</td>
                                    <td data-label="Cargo">{responsable.nombreCargo}</td>
                                    <td data-label="Acciones">
                                        <div className="action-buttons">
                                            {/* Botón Actualizar primero */}
                                            <button
                                                className="action-btn btn-update" // Clase común
                                                onClick={() => navigate(`/Responsable/formulario/editar/${responsable.idResponsable}`)}
                                                title="Editar Responsable"
                                            >
                                                <i className='bx bx-edit-alt'></i> Editar
                                            </button>
                                            {/* Botón Eliminar después */}
                                            <button
                                                className="action-btn btn-delete" // Clase común
                                                onClick={() => deleteResponsable(responsable.idResponsable)}
                                                title="Eliminar Responsable"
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

export default ListResponsableComponent;