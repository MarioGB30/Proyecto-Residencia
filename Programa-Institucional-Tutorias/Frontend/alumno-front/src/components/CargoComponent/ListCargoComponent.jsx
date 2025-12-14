import React, { useEffect, useState } from 'react';
import { listCargos, eliminarCargo } from '../../services/CargoService';
import { useNavigate } from 'react-router-dom';
// Importa el CSS común o el específico
//import '../../styles/common-list.css'; // Ejemplo si usas común
import './ListCargoComponent.css'; // O importa este si es específico

export const ListCargoComponent = () => {
    const [cargos, setCargos] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        cargarCargos();
    }, []);

    function cargarCargos() {
        setLoading(true);
        listCargos()
            .then((response) => {
                setCargos(response.data || []);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error al obtener cargos:', error);
                setLoading(false);
            });
    }

    function deleteCargo(id) {
        if (window.confirm('¿Estás seguro de eliminar este cargo?')) {
            eliminarCargo(id)
                .then(() => {
                    alert('Cargo eliminado correctamente');
                    cargarCargos();
                })
                .catch(error => {
                    console.error('Error al eliminar cargo:', error);
                    alert('Error al eliminar el cargo.');
                });
        }
    }

    // Decide qué clases usar basado en si tienes CSS común o no
    const containerClass = "list-cargo-container"; // O "list-container"
    const headerClass = "list-cargo-header";       // O "list-header"
    const titleClass = "list-cargo-title";         // O "list-title"
    const btnAddClass = "btn-add-cargo";           // O "btn-add"

    return (
        <div className={containerClass}>
            <div className={headerClass}>
                <h2 className={titleClass}>
                    <i className='bx bxs-briefcase'></i> {/* Icono para Cargos */}
                    Lista de Cargos
                </h2>
                <button
                    type="button"
                    className={btnAddClass}
                    // Asegúrate que la ruta del formulario sea correcta
                    onClick={() => navigate('/cargo/formulario')}
                >
                    <i className='bx bx-plus'></i> Nuevo Cargo
                </button>
            </div>

            <div className="data-table-container"> {/* Clase común */}
                {loading ? (
                    <div className="loading-state"> {/* Clase común */}
                        <i className='bx bx-loader-alt bx-spin'></i>
                        Cargando cargos...
                    </div>
                ) : cargos.length === 0 ? (
                    <div className="empty-state"> {/* Clase común */}
                        <i className='bx bx-info-circle'></i>
                        No hay cargos para mostrar. ¡Añade uno nuevo!
                    </div>
                ) : (
                    <table className="data-table"> {/* Clase común */}
                        <thead>
                            <tr>
                                {/* Iconos opcionales en cabeceras */}
                                <th><i className='bx bx-hash'></i>Id</th>
                                <th><i className='bx bxs-user-badge'></i>Nombre del Cargo</th>
                                <th><i className='bx bxs-detail'></i>Descripción</th>
                                <th><i className='bx bx-cog'></i>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cargos.map((cargo) => (
                                <tr key={cargo.idCargo}>
                                    <td data-label="Id">{cargo.idCargo}</td>
                                    <td data-label="Nombre">{cargo.nombreCargo}</td>
                                    <td data-label="Descripción">{cargo.descripcion}</td>
                                    <td data-label="Acciones">
                                        <div className="action-buttons"> {/* Clase común */}
                                            <button
                                                className="action-btn btn-update" // Clases comunes
                                                // Asegúrate que la ruta de editar sea correcta
                                                onClick={() => navigate(`/cargo/formulario/editar/${cargo.idCargo}`)}
                                                title="Editar Cargo"
                                            >
                                                <i className='bx bx-edit-alt'></i> Editar
                                            </button>
                                            <button
                                                className="action-btn btn-delete" // Clases comunes
                                                onClick={() => deleteCargo(cargo.idCargo)}
                                                title="Eliminar Cargo"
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

export default ListCargoComponent;