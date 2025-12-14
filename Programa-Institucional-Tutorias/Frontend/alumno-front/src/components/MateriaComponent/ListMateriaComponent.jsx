import { useEffect, useState } from 'react';
import { listMaterias, eliminarMateria } from '../../services/MateriaService';
import { useNavigate } from 'react-router-dom';
// Asegúrate que la ruta sea correcta y que el archivo CSS exista
//import '../../lista.css';
import './ListMateria.css';

export const ListMateriaComponent = () => {
    const [materias, setMaterias] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        cargarMaterias();
    }, []);

    function cargarMaterias() {
        setLoading(true);
        setError(null);
        listMaterias()
            .then((response) => {
                if (response.data && Array.isArray(response.data)) {
                    setMaterias(response.data);
                } else {
                    console.warn("Formato inesperado en respuesta de listMaterias:", response.data);
                    setMaterias([]);
                }
            })
            .catch((error) => {
                console.error('Error al obtener materias:', error);
                setError("Error al cargar la lista de materias. Por favor, inténtelo de nuevo más tarde.");
                setMaterias([]);
            })
            .finally(() => {
                 setLoading(false);
            });
    }

    function deleteMateria(id, nombreMateria) {
        // Usar un modal de confirmación más visual sería ideal, pero window.confirm por ahora
        if (window.confirm(`❓ ¿Está seguro de eliminar la materia "${nombreMateria}" (ID: ${id})? Esta acción no se puede deshacer.`)) {
            eliminarMateria(id)
                .then(() => {
                    // Podrías usar un sistema de notificaciones (toast) aquí
                    alert(`✅ Materia "${nombreMateria}" eliminada correctamente.`);
                    cargarMaterias();
                })
                .catch(error => {
                     console.error(`Error al eliminar materia ${id}:`, error);
                     let mensaje = '❌ Error al eliminar la materia.';
                     if (error.response?.data?.mensaje) {
                        mensaje += ` ${error.response.data.mensaje}`;
                     } else if (error.response?.status === 409) {
                         mensaje += ' No se puede eliminar porque tiene maestros o alumnos asignados.';
                     }
                     alert(mensaje);
                });
        }
    }

    // --- Renderizado ---
    if (loading) {
      // Usar el estado de carga estilizado
      return (
          <div className="list-materia-container"> {/* Mantener contenedor principal */}
               <div className="loading-state">
                    <i className="bi bi-arrow-clockwise"></i>
                    <p>Cargando materias...</p>
               </div>
          </div>
      );
    }

    return (
        // Contenedor principal con la clase adaptada
        <div className="list-materia-container">
            {/* Encabezado con título e icono */}
            <div className="list-materia-header">
                 <h1 className="list-materia-title">
                    <i className="bi bi-journal-bookmark-fill"></i> {/* Icono para materias */}
                    Gestión de Materias
                 </h1>
                 {/* Botón estilizado para añadir */}
                 <button
                    type="button"
                    className="btn-add-materia" /* Clase adaptada */
                    onClick={() => navigate('/materias/formulario')}
                 >
                      <i className="bi bi-plus-lg"></i> {/* Icono diferente */}
                      Nueva Materia
                 </button>
            </div>

             {/* Mostrar mensaje de error estilizado */}
             {error && (
                <div className="error-message">
                    <i className="bi bi-exclamation-triangle-fill"></i>
                    <span>{error}</span>
                </div>
             )}

            {/* Contenedor de la tabla estilizado */}
            <div className="data-table-container">
                { /* Mostrar estado vacío estilizado si no hay materias y no hay error */ }
                { !loading && materias.length === 0 && !error && (
                     <div className="empty-state">
                          <i className="bi bi-journal-x"></i>
                          <p>No hay materias registradas actualmente.</p>
                          <p>¡Crea la primera usando el botón "Nueva Materia"!</p>
                     </div>
                )}

                { /* Mostrar tabla solo si hay materias */ }
                {materias.length > 0 && (
                    <table className="data-table"> {/* Clase de tabla estilizada */}
                        <thead>
                            <tr>
                                {/* Cabeceras con iconos */}
                                <th><i className="bi bi-hash"></i>Id</th>
                                <th><i className="bi bi-upc-scan"></i>Clave</th>
                                <th><i className="bi bi-card-heading"></i>Nombre</th>
                                <th><i className="bi bi-building"></i>Carrera</th>
                                <th><i className="bi bi-bar-chart-line-fill"></i>SATCA</th>
                                <th><i className="bi bi-gear-fill"></i>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {materias.map((materia) => (
                                <tr key={materia.id}>
                                    {/* Celdas con clases específicas opcionales */}
                                    <td className="materia-id-cell">{materia.id}</td>
                                    <td className="materia-clave-cell">{materia.claveMateria}</td>
                                    <td className="materia-nombre-cell">{materia.nombreMateria}</td>
                                    <td>{materia.carrera}</td>
                                    <td>{materia.satca}</td>
                                    <td>
                                        {/* Botones de acción redondos con iconos */}
                                        <div className="action-buttons-materia">
                                             <button
                                                 className="action-btn-materia btn-materia-details" /* Clase base + específica */
                                                 onClick={() => navigate(`/materia/detalles/${materia.id}`)}
                                                 title="Ver Detalles" // Tooltip importante
                                                 aria-label="Ver Detalles de la Materia" // Para accesibilidad
                                             >
                                                 <i className="bi bi-eye-fill"></i>
                                             </button>
                                            <button
                                                className="action-btn-materia btn-materia-edit"
                                                onClick={() => navigate(`/materias/formulario/editar/${materia.id}`)}
                                                title="Editar Materia"
                                                aria-label="Editar Materia"
                                            >
                                                 <i className="bi bi-pencil-fill"></i>
                                            </button>
                                            <button
                                                className="action-btn-materia btn-materia-delete"
                                                onClick={() => deleteMateria(materia.id, materia.nombreMateria)}
                                                title="Eliminar Materia"
                                                aria-label="Eliminar Materia"
                                            >
                                                 <i className="bi bi-trash3-fill"></i> {/* Icono diferente */}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div> {/* Fin data-table-container */}
        </div> // Fin list-materia-container
    );
};

export default ListMateriaComponent;









{/* 
import { useEffect, useState } from 'react';
import { listMaterias, eliminarMateria } from '../services/MateriaService';
// Agregar esta importación al inicio del archivo ListMateriaComponent.jsx
import { 
    asignarMaestroMateria, 
    obtenerMaestrosNoAsignados, 
    eliminarMaestroMateria,
    obtenerMaestrosDeMateria 
} from '../services/MateriaMaestroService';
import { useNavigate } from 'react-router-dom';
import '../lista.css';

export const ListMateriaComponent = () => {
    const [materias, setMaterias] = useState([]);
    const navigate = useNavigate();

    const [showModalMaestros, setShowModalMaestros] = useState(false);
    const [maestrosDisponibles, setMaestrosDisponibles] = useState([]);
    const [maestrosSeleccionados, setMaestrosSeleccionados] = useState([]);
    const [materiaSeleccionada, setMateriaSeleccionada] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [loadingMaestros, setLoadingMaestros] = useState(false);

    const limpiarModal = () => {
        document.body.style.overflow = 'auto'; // Restaurar el scroll
        setShowModalMaestros(false);
        setMaestrosSeleccionados([]);
        setSearchTerm('');
        setMaestrosDisponibles([]);
        document.body.classList.remove('modal-open');
    };

    const handleShowAsignarMaestros = async (materiaId) => {
        setMateriaSeleccionada(materiaId);
        setLoadingMaestros(true);
        try {
            const response = await obtenerMaestrosNoAsignados(materiaId);
            if (response.data && Array.isArray(response.data)) {
                setMaestrosDisponibles(response.data);
                setShowModalMaestros(true);
            } else {
                throw new Error('Formato de respuesta inválido');
            }
        } catch (error) {
            console.error('Error al cargar maestros:', error);
            let mensaje = 'Error al cargar los maestros disponibles';
            if (error.response) {
                // Si hay una respuesta del servidor con un mensaje
                mensaje += `: ${error.response.data.mensaje || error.response.data || 'Error del servidor'}`;
            } else if (error.request) {
                mensaje += ': No se pudo conectar con el servidor';
            } else {
                mensaje += `: ${error.message}`;
            }
            alert(mensaje);
        } finally {
            setLoadingMaestros(false);
        }
    };

    const handleAsignarMaestros = async () => {
        try {
            setLoadingMaestros(true); // Añadir indicador de carga
            const promises = maestrosSeleccionados.map(idMaestro =>
                asignarMaestroMateria({
                    maestroId: idMaestro,
                    materiaId: materiaSeleccionada
                })
            );
    
            await Promise.all(promises);
            cargarMaterias(); // Recargar la lista
            alert('Maestros asignados correctamente');
            limpiarModal();
        } catch (error) {
            console.error('Error al asignar maestros:', error);
            let mensaje = 'Error al asignar los maestros seleccionados';
            if (error.response?.data?.mensaje) {
                mensaje += `: ${error.response.data.mensaje}`;
            }
            alert(mensaje);
        } finally {
            setLoadingMaestros(false); // Asegurarse de quitar el indicador de carga
        }
    };

    const toggleSeleccionMaestro = (maestroId) => {
        setMaestrosSeleccionados(prev =>
            prev.includes(maestroId)
                ? prev.filter(id => id !== maestroId)
                : [...prev, maestroId]
        );
    };

    const filteredMaestros = maestrosDisponibles.filter(maestro =>
        maestro.claveMaestro.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {

        // Efecto de montaje
        cargarMaterias();

        const handleEscape = (event) => {
            if (event.key === 'Escape' && showModalMaestros) {
                limpiarModal();
            }
        };
    
        document.addEventListener('keydown', handleEscape);
        
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'auto';
            document.body.classList.remove('modal-open');
        };

        
    
        // Efecto de limpieza cuando el componente se desmonte
        return () => {
            document.body.classList.remove('modal-open');
        };
    }, [showModalMaestros]);

    function cargarMaterias() {
        listMaterias()
            .then((response) => {
                setMaterias(response.data);
            })
            .catch((error) => {
                console.error('Error al obtener materias:', error);
            });
    }

    function deleteMateria(id) {
        if (window.confirm('¿Estás seguro de eliminar esta materia?')) {
            eliminarMateria(id)
                .then(() => {
                    alert('Materia eliminada correctamente');
                    cargarMaterias(); // Recargar la lista después de eliminar
                })
                .catch(error => console.error('Error al eliminar materia:', error));
        }
    }

    return (
        <div>
            <hr />
            <h2>Lista de Materias</h2>
            <button type="button" className="btn btn-success" onClick={() => navigate('/materias/formulario')}>Nueva Materia</button>
            
            <hr />

            <table className="table tabla">
                <thead className="table-dark">
                    <tr>
                        <th>Id</th>
                        <th>Clave</th>
                        <th>SATCA</th>
                        <th>Carrera</th>
                        <th>Nombre</th>

                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody className="table-dark">
                    {materias.map((materia) => (
                        <tr key={materia.id}>
                            <td>{materia.id}</td>
                            <td>{materia.claveMateria}</td>
                            <td>{materia.satca}</td>
                            <td>{materia.carrera}</td>
                            <td>{materia.nombreMateria}</td>
                            {/* 
                            <td>{materia.descripcion}</td>
                            *
                            <td>
                            <button className="btn btn-info me-2" onClick={() => navigate(`/materias/formulario/editar/${materia.id}`)}>Actualizar</button>
                            <button className="btn btn-danger" onClick={() => deleteMateria(materia.id)}>Eliminar</button>
                            <button className="btn btn-primary" onClick={() => navigate(`/materia/detalles/${materia.id}`)}>Ver Detalles</button>
                            <button className="btn btn-warning" onClick={() => navigate(`/materia/${materia.id}/alumnos`)}>Ver alumnos</button>
                            <button className="btn btn-success" onClick={() => handleShowAsignarMaestros(materia.id)}>Asignar maestro</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>



            {showModalMaestros && (
                <>
                    <div className="modal-backdrop-custom" onClick={limpiarModal}></div>
                    <div className="modal-custom">
                        <div className="modal-dialog modal-lg">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Asignar Maestros</h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={limpiarModal}
                                        aria-label="Close"
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Buscar por clave de maestro..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>

                                    {loadingMaestros ? (
                                        <div className="text-center">
                                            <div className="spinner-border" role="status">
                                                <span className="visually-hidden">Cargando...</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="row">
                                            {filteredMaestros.length === 0 ? (
                                                <div className="col-12 text-center">
                                                    <p className="text-muted">
                                                        {searchTerm ? "No se encontraron maestros con esa clave" : "No hay maestros disponibles"}
                                                    </p>
                                                </div>
                                            ) : (
                                                filteredMaestros.map(maestro => (
                                                    <div key={maestro.idMaestro} className="col-md-6 mb-3">
                                                        <div className={`card ${maestrosSeleccionados.includes(maestro.idMaestro)
                                                                ? 'border-primary'
                                                                : ''
                                                            }`}>
                                                            <div className="card-body">
                                                                <div className="form-check">
                                                                    <input
                                                                        type="checkbox"
                                                                        className="form-check-input"
                                                                        id={`maestro-${maestro.idMaestro}`}
                                                                        checked={maestrosSeleccionados.includes(maestro.idMaestro)}
                                                                        onChange={() => toggleSeleccionMaestro(maestro.idMaestro)}
                                                                    />
                                                                    <label
                                                                        className="form-check-label"
                                                                        htmlFor={`maestro-${maestro.idMaestro}`}
                                                                    >
                                                                        <div>
                                                                            <strong>{maestro.nombre}</strong>
                                                                            <br />
                                                                            <small>Clave: {maestro.claveMaestro}</small>
                                                                            <br />
                                                                            <small>Especialidad: {maestro.especialidad?.nombre || 'No especificada'}</small>
                                                                        </div>
                                                                    </label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    )}
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={limpiarModal}
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={handleAsignarMaestros}
                                        disabled={maestrosSeleccionados.length === 0}
                                    >
                                        Asignar Seleccionados
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

        </div>




    );
};

export default ListMateriaComponent;
*/}
