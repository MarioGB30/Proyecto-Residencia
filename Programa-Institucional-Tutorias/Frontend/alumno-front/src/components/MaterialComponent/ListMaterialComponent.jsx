import React, { useEffect, useState } from 'react';
import { listMateriales, eliminarMaterial } from '../../services/MaterialService';
import { useNavigate } from 'react-router-dom';
import './ListMaterialComponent.css'; // Importa los nuevos estilos

export const ListMaterialComponent = () => {
    const [materiales, setMateriales] = useState([]);
    const [loading, setLoading] = useState(true); // Estado de carga
    const navigate = useNavigate();

    useEffect(() => {
        cargarMateriales();
    }, []);

    function cargarMateriales() {
        setLoading(true); // Inicia carga
        listMateriales()
            .then((response) => {
                setMateriales(response.data || []); // Asegura que sea un array
                setLoading(false); // Finaliza carga
            })
            .catch((error) => {
                console.error('Error al obtener materiales:', error);
                setLoading(false); // Finaliza carga con error
                // Considera mostrar un mensaje de error al usuario
            });
    }

    function deleteMaterial(id) {
        if (window.confirm('¿Estás seguro de eliminar este material?')) {
            eliminarMaterial(id)
                .then(() => {
                    alert('Material eliminado correctamente');
                    cargarMateriales(); // Recargar la lista
                })
                .catch(error => {
                    console.error('Error al eliminar material:', error);
                    alert('Error al eliminar el material.');
                });
        }
    }

    return (
        <div className="list-material-container">
            {/* Encabezado */}
            <div className="list-material-header">
                <h2 className="list-material-title">
                    {/* Icono representativo para Materiales */}
                    <i className='bx bxs-book-content'></i>
                    Lista de Materiales
                </h2>
                <button
                    type="button"
                    className="btn-add-material"
                    onClick={() => navigate('/Material/formulario')}
                >
                    <i className='bx bx-plus'></i> Nuevo Material
                </button>
            </div>

            {/* Contenedor de la tabla */}
            <div className="data-table-container">
                {loading ? (
                    <div className="loading-state">
                        <i className='bx bx-loader-alt bx-spin'></i>
                        Cargando materiales...
                    </div>
                ) : materiales.length === 0 ? (
                    <div className="empty-state">
                        <i className='bx bx-info-circle'></i>
                        No hay materiales registrados. ¡Añade uno nuevo!
                    </div>
                ) : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Descripción</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {materiales.map((material) => (
                                <tr key={material.idMaterial}>
                                    <td data-label="Id">{material.idMaterial}</td>
                                    <td data-label="Descripción">{material.descripcion}</td>
                                    <td data-label="Acciones">
                                        <div className="action-buttons">
                                            {/* Botón Editar primero */}
                                            <button
                                                className="action-btn btn-update"
                                                onClick={() => navigate(`/Material/formulario/editar/${material.idMaterial}`)}
                                                title="Editar Material"
                                            >
                                                <i className='bx bx-edit-alt'></i> Editar
                                            </button>
                                             {/* Botón Eliminar después */}
                                            <button
                                                className="action-btn btn-delete"
                                                onClick={() => deleteMaterial(material.idMaterial)}
                                                title="Eliminar Material"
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

export default ListMaterialComponent;