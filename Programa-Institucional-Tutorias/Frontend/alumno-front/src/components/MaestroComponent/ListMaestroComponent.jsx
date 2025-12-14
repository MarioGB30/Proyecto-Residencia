// src/components/ListMaestroComponent.jsx  <-- Asegúrate de la ruta

import React, { useEffect, useState } from 'react';
import { listMaestros, eliminarMaestro } from '../../services/MaestroService'; // Verifica la ruta del servicio
import { useNavigate } from 'react-router-dom';
import './ListMaestro.css'; // <--- IMPORTANTE: Importa el CSS específico

export const ListMaestroComponent = () => {
    const [maestros, setMaestros] = useState([]); // Renombrado para claridad
    const [loading, setLoading] = useState(true); // Estado de carga
    const navigate = useNavigate();

    useEffect(() => {
        cargarMaestros();
    }, []);

    function cargarMaestros() {
        setLoading(true);
        listMaestros()
            .then((response) => {
                setMaestros(response.data || []); // Asegura array
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching maestros:", error);
                setLoading(false);
                // Podrías añadir un estado para mostrar un mensaje de error aquí
                // setError("No se pudieron cargar los maestros.");
            });
    }

    function deleteMaestro(id) {
        if (window.confirm("¿Estás seguro de eliminar este maestro?")) {
            eliminarMaestro(id)
                .then(() => {
                    alert("Maestro eliminado correctamente");
                    cargarMaestros(); // Recargar
                })
                .catch(error => {
                    console.error("Error eliminando maestro:", error);
                    alert("Error al eliminar el maestro.");
                });
        }
    }

    return (
        // Contenedor principal con su clase específica
        <div className="list-maestro-container">
            {/* Encabezado con sus clases específicas */}
            <div className="list-maestro-header">
                <h2 className="list-maestro-title">
                    <i className='bx bxs-user-rectangle'></i> {/* Icono para Maestros */}
                    Lista de Maestros
                </h2>
                <button
                    type="button"
                    className="btn-add-maestro" // Botón con su clase específica
                    onClick={() => navigate('/maestros/formulario')} // Verifica la ruta
                >
                    <i className='bx bx-user-plus'></i> Nuevo Maestro
                </button>
            </div>

            {/* Contenedor de la tabla */}
            <div className="data-table-container"> {/* Clase común */}
                {loading ? (
                    <div className="loading-state"> {/* Clase común */}
                        <i className='bx bx-loader-alt bx-spin'></i>
                        Cargando maestros...
                    </div>
                ) : maestros.length === 0 ? (
                    <div className="empty-state"> {/* Clase común */}
                        <i className='bx bx-user-x'></i>
                        No hay maestros registrados. ¡Añade uno nuevo!
                    </div>
                ) : (
                    // Tabla y botones usan clases comunes/específicas definidas en el CSS
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th><i className='bx bx-hash'></i>Id</th>
                                <th><i className='bx bxs-user'></i>Nombre</th>
                                <th><i className='bx bxs-check-shield'></i>¿Es Tutor?</th>
                                <th><i className='bx bx-cog'></i>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {maestros.map((maestro) => (
                                <tr key={maestro.idMaestro}>
                                    <td data-label="Id">{maestro.idMaestro}</td>
                                    {/* Asegúrate que los nombres de propiedad sean correctos */}
                                    <td data-label="Nombre">{`${maestro.nombre || ''} ${maestro.apellidoPaterno || ''} ${maestro.apellidoMaterno || ''}`.trim()}</td>
                                    <td data-label="¿Es Tutor?">
                                        <span className={`status-badge ${maestro.esTutor ? 'tutor-yes' : 'tutor-no'}`}>
                                            {maestro.esTutor ? 'SI' : 'NO'}
                                        </span>
                                    </td>
                                    <td data-label="Acciones">
                                        <div className="action-buttons">
                                            <button
                                                className="action-btn btn-update"
                                                onClick={() => navigate(`/maestro/formulario/editar/${maestro.idMaestro}`)} // Verifica ruta
                                                title="Editar Maestro"
                                            >
                                                <i className='bx bx-edit-alt'></i> Editar
                                            </button>
                                            <button
                                                className="action-btn btn-details"
                                                onClick={() => navigate(`/maestro/detalles/${maestro.idMaestro}`)} // Verifica ruta
                                                title="Ver Detalles"
                                            >
                                                <i className='bx bx-show'></i> Detalles
                                            </button>
                                            <button
                                                className="action-btn btn-delete"
                                                onClick={() => deleteMaestro(maestro.idMaestro)}
                                                title="Eliminar Maestro"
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
            {/* Botón Extra */}
            <button
                className="btn-view-tutors"
                onClick={() => navigate(`/Maestros/Tutores`)} // Verifica ruta
                title="Ver solo Maestros Tutores"
            >
                 <i className='bx bxs-user-check'></i> Ver Maestros Tutores
            </button>
        </div>
    );
};

export default ListMaestroComponent;