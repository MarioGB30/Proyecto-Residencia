import React, { useEffect, useState } from 'react';
// Ya no necesitamos importar servicios de Material aquí si no se usan
// import { listMateriales, eliminarMaterial } from '../../services/MaterialService';
import { listEvidencias, eliminarEvidencia } from '../../services/EvidenciaService';
import { useNavigate } from 'react-router-dom';
import './ListEvidenciaComponent.css'; // Importa los nuevos estilos

export const ListEvidenciaComponent = () => {
    const [evidencias, setEvidencias] = useState([]);
    const [loading, setLoading] = useState(true); // Estado de carga
    const navigate = useNavigate();

    useEffect(() => {
        cargarEvidencias();
    }, []);

    function cargarEvidencias() {
        setLoading(true); // Inicia carga
        listEvidencias()
            .then((response) => {
                setEvidencias(response.data || []); // Asegura que sea un array
                setLoading(false); // Finaliza carga
            })
            .catch((error) => {
                console.error('Error al obtener evidencias:', error);
                setLoading(false); // Finaliza carga incluso con error
                // Podrías añadir un estado de error aquí si quieres mostrar un mensaje
            });
    }

    function deleteEvidencia(id) {
        if (window.confirm('¿Estás seguro de eliminar esta evidencia?')) {
            eliminarEvidencia(id)
                .then(() => {
                    alert('Evidencia eliminada correctamente');
                    cargarEvidencias(); // Recargar la lista
                })
                .catch(error => {
                    console.error('Error al eliminar evidencia:', error);
                    alert('Error al eliminar la evidencia.');
                });
        }
    }

    return (
        <div className="list-evidencia-container">
            {/* Encabezado */}
            <div className="list-evidencia-header">
                <h2 className="list-evidencia-title">
                    <i className='bx bxs-file-find'></i> {/* Icono para Evidencias */}
                    Lista de Evidencias
                </h2>
                <button
                    type="button"
                    className="btn-add-evidencia"
                    onClick={() => navigate('/Evidencia/formulario')}
                >
                    <i className='bx bx-plus'></i> Nueva Evidencia
                </button>
            </div>

            {/* Contenedor de la tabla */}
            <div className="data-table-container">
                {loading ? (
                    <div className="loading-state">
                        <i className='bx bx-loader-alt bx-spin'></i>
                        Cargando evidencias...
                    </div>
                ) : evidencias.length === 0 ? (
                    <div className="empty-state">
                        <i className='bx bx-info-circle'></i>
                        No hay evidencias para mostrar. ¡Añade una nueva!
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
                            {evidencias.map((evidencia) => (
                                <tr key={evidencia.idEvidencia}>
                                    {/* Añadir data-label es útil para CSS de layout de tarjeta en móvil (opcional) */}
                                    <td data-label="Id">{evidencia.idEvidencia}</td>
                                    <td data-label="Descripción">{evidencia.descripcion}</td>
                                    <td data-label="Acciones">
                                        <div className="action-buttons">
                                            <button
                                                className="action-btn btn-update"
                                                onClick={() => navigate(`/Evidencia/formulario/editar/${evidencia.idEvidencia}`)}
                                                title="Editar Evidencia" // Tooltip básico
                                            >
                                                <i className='bx bx-edit-alt'></i> Editar
                                            </button>
                                            <button
                                                className="action-btn btn-delete"
                                                onClick={() => deleteEvidencia(evidencia.idEvidencia)}
                                                title="Eliminar Evidencia" // Tooltip básico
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

export default ListEvidenciaComponent;