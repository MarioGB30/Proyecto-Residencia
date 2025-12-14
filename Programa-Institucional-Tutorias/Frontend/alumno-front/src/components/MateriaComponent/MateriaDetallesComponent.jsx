import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Import useNavigate
import {
    obtenerMateriaPorId,
    obtenerAlumnosPorMateria,
    obtenerMaestrosPorMateria,
    eliminarAlumnoDeMateria,
    eliminarMaestroDeMateria,
    inscribirAlumnosEnMateria
} from "../../services/MateriaService";
import { listAlumnos } from "../../services/AlumnoService";
import {
    asignarMaestroMateria,
    obtenerMaestrosNoAsignados
} from "../../services/MateriaMaestroService";
import './MateriaDetalles.css'; // Import the CSS
import 'bootstrap-icons/font/bootstrap-icons.css'; // Ensure icons are loaded

export const MateriaDetallesComponent = () => {
    const { id } = useParams();
    const navigate = useNavigate(); // Hook for navigation
    const [materia, setMateria] = useState(null);
    const [alumnos, setAlumnos] = useState([]);
    const [maestros, setMaestros] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Modal Alumnos States
    const [showModalAlumnos, setShowModalAlumnos] = useState(false);
    const [alumnosDisponibles, setAlumnosDisponibles] = useState([]);
    const [alumnosSeleccionados, setAlumnosSeleccionados] = useState([]);
    const [searchTermAlumnos, setSearchTermAlumnos] = useState('');
    const [loadingModalAlumnos, setLoadingModalAlumnos] = useState(false);

    // Modal Maestros States
    const [showModalMaestros, setShowModalMaestros] = useState(false);
    const [maestrosDisponibles, setMaestrosDisponibles] = useState([]);
    const [maestrosSeleccionados, setMaestrosSeleccionados] = useState([]);
    const [searchTermMaestros, setSearchTermMaestros] = useState('');
    const [loadingMaestros, setLoadingMaestros] = useState(false);

    // --- Load Data Effect ---
    useEffect(() => {
        const cargarDatos = async () => {
            setLoading(true);
            setError(null);
            try {
                // Fetch all data concurrently
                const [materiaResponse, alumnosResponse, maestrosResponse] = await Promise.all([
                    obtenerMateriaPorId(id),
                    obtenerAlumnosPorMateria(id),
                    obtenerMaestrosPorMateria(id)
                ]);

                // Validate responses before setting state
                if (!materiaResponse.data) throw new Error("No se encontró la materia.");

                setMateria(materiaResponse.data);
                setAlumnos(Array.isArray(alumnosResponse.data) ? alumnosResponse.data : []);
                setMaestros(Array.isArray(maestrosResponse.data) ? maestrosResponse.data : []);

            } catch (err) {
                console.error("Error obteniendo los detalles:", err);
                setError(err.message || "Error al cargar los datos de la materia."); // Set specific error message
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            cargarDatos();
        } else {
            setError("ID de materia no proporcionado."); // Handle missing ID
            setLoading(false);
        }

        // Cleanup function
        return () => {
          limpiarModalMaestros();
          limpiarModalAlumnos(); // Create this function if needed or reset state here
        }

    }, [id]);

    // --- Delete Handlers ---
    const handleEliminarMaestro = async (maestroId, maestroNombre) => {
        if (window.confirm(`❓ ¿Está seguro de desasignar al maestro "${maestroNombre}" de esta materia?`)) {
            try {
                await eliminarMaestroDeMateria(id, maestroId);
                const response = await obtenerMaestrosPorMateria(id);
                setMaestros(Array.isArray(response.data) ? response.data : []);
                alert('✅ Maestro desasignado correctamente.'); // Simple confirmation
            } catch (error) {
                console.error('Error al desasignar maestro:', error);
                alert('❌ Error al desasignar el maestro.');
            }
        }
    };

    const handleEliminarAlumno = async (alumnoId, alumnoNombre) => {
        if (window.confirm(`❓ ¿Está seguro de dar de baja al alumno "${alumnoNombre}" de esta materia?`)) {
            try {
                await eliminarAlumnoDeMateria(id, alumnoId);
                const response = await obtenerAlumnosPorMateria(id);
                setAlumnos(Array.isArray(response.data) ? response.data : []);
                alert('✅ Alumno dado de baja correctamente.');
            } catch (error) {
                console.error('Error al dar de baja alumno:', error);
                alert('❌ Error al dar de baja el alumno.');
            }
        }
    };


    // --- Alumnos Modal Handlers ---
    const limpiarModalAlumnos = () => {
        setShowModalAlumnos(false);
        setAlumnosSeleccionados([]);
        setSearchTermAlumnos('');
        setAlumnosDisponibles([]);
    };

    const handleShowInscribirAlumnos = async () => {
        setLoadingModalAlumnos(true);
        // Clear previous selections/search
        setSearchTermAlumnos('');
        setAlumnosSeleccionados([]);
        try {
            const todosAlumnosResponse = await listAlumnos();
            if (!todosAlumnosResponse.data || !Array.isArray(todosAlumnosResponse.data)) {
               throw new Error("Respuesta inválida al obtener todos los alumnos");
            }
            const todosAlumnos = todosAlumnosResponse.data;
            const alumnosInscritosIds = alumnos.map(a => a.id);
            const alumnosNoInscritos = todosAlumnos.filter(a => !alumnosInscritosIds.includes(a.id));

            setAlumnosDisponibles(alumnosNoInscritos);
            setShowModalAlumnos(true);
        } catch (error) {
            console.error('Error al cargar alumnos para inscribir:', error);
            alert('❌ Error al cargar la lista de alumnos disponibles.');
        } finally {
            setLoadingModalAlumnos(false);
        }
    };

    const handleInscribirAlumnos = async () => {
        if (alumnosSeleccionados.length === 0) {
            alert('⚠️ Seleccione al menos un alumno para inscribir.');
            return;
        }
        setLoadingModalAlumnos(true); // Show loading feedback on button
        try {
            const promises = alumnosSeleccionados.map(alumnoId =>
                inscribirAlumnosEnMateria({ alumnoId, materiaId: id })
            );
            await Promise.all(promises);
            alert('✅ Alumnos inscritos correctamente.');
            const response = await obtenerAlumnosPorMateria(id); // Refresh list
            setAlumnos(Array.isArray(response.data) ? response.data : []);
            limpiarModalAlumnos(); // Close and clear modal
        } catch (error) {
            console.error('Error al inscribir alumnos:', error);
            let mensaje = '❌ Error al inscribir los alumnos seleccionados.';
            // Add more specific error handling if possible
            alert(mensaje);
        } finally {
             setLoadingModalAlumnos(false); // Hide loading feedback
        }
    };

    const toggleSeleccionAlumno = (alumnoId) => {
        setAlumnosSeleccionados(prev =>
            prev.includes(alumnoId) ? prev.filter(id => id !== alumnoId) : [...prev, alumnoId]
        );
    };

    const filteredAlumnosDisponibles = alumnosDisponibles.filter(a =>
        a.numeroControl.toLowerCase().includes(searchTermAlumnos.toLowerCase()) ||
        `${a.nombreAlumno || ''} ${a.apellidosAlumno || ''}`.toLowerCase().includes(searchTermAlumnos.toLowerCase())
    );


    // --- Maestros Modal Handlers ---
    const limpiarModalMaestros = () => {
        setShowModalMaestros(false);
        setMaestrosSeleccionados([]);
        setSearchTermMaestros('');
        setMaestrosDisponibles([]);
    };

    const handleShowAsignarMaestros = async () => {
        setLoadingMaestros(true);
        setSearchTermMaestros('');
        setMaestrosSeleccionados([]);
        try {
            const response = await obtenerMaestrosNoAsignados(id);
            if (response.data && Array.isArray(response.data)) {
                setMaestrosDisponibles(response.data);
                setShowModalMaestros(true);
            } else {
                setMaestrosDisponibles([]);
                setShowModalMaestros(true); // Show modal even if empty
            }
        } catch (error) {
            console.error('Error al cargar maestros no asignados:', error);
            alert('❌ Error al cargar los maestros disponibles para asignar.');
        } finally {
            setLoadingMaestros(false);
        }
    };

    const handleAsignarMaestros = async () => {
        if (maestrosSeleccionados.length === 0) {
            alert('⚠️ Seleccione al menos un maestro para asignar.');
            return;
        }
        setLoadingMaestros(true); // Show loading feedback on button
        try {
            const promises = maestrosSeleccionados.map(maestroId =>
                asignarMaestroMateria({ maestroId, materiaId: id })
            );
            await Promise.all(promises);
            alert('✅ Maestros asignados correctamente.');
            const response = await obtenerMaestrosPorMateria(id); // Refresh list
            setMaestros(Array.isArray(response.data) ? response.data : []);
            limpiarModalMaestros();
        } catch (error) {
            console.error('Error al asignar maestros:', error);
            let mensaje = '❌ Error al asignar los maestros seleccionados.';
            alert(mensaje);
        } finally {
            setLoadingMaestros(false); // Hide loading feedback
        }
    };

    const toggleSeleccionMaestro = (maestroId) => {
        setMaestrosSeleccionados(prev =>
            prev.includes(maestroId) ? prev.filter(id => id !== maestroId) : [...prev, maestroId]
        );
    };

    const filteredMaestrosDisponibles = maestrosDisponibles.filter(m =>
        m.claveMaestro.toLowerCase().includes(searchTermMaestros.toLowerCase()) ||
        m.nombre.toLowerCase().includes(searchTermMaestros.toLowerCase())
    );

    // --- Render Logic ---
    if (loading) {
        return (
            <div className="details-view-container"> {/* Use consistent container */}
                <div className="loading-state-fullpage">
                    <i className="bi bi-arrow-clockwise"></i>
                    <p>Cargando detalles de la materia...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="details-view-container"> {/* Use consistent container */}
                 <div className="details-header">
                    <h1 className="details-title"><i className="bi bi-exclamation-octagon-fill text-danger"></i> Error</h1>
                    <button type="button" className="btn-back-to-list" onClick={() => navigate('/materias')}>
                        <i className="bi bi-arrow-left-circle-fill"></i> Volver a Lista
                    </button>
                 </div>
                 <div className="error-state-fullpage" style={{minHeight: 'auto', background: 'var(--light-red)', border: '1px solid var(--red)', borderRadius: '15px'}}>
                    <i className="bi bi-wifi-off" style={{color: 'var(--red)'}}></i>
                    <p style={{color: 'var(--red)', fontWeight: 'bold'}}>{error}</p>
                    <p>No se pudieron cargar los datos. Por favor, intente de nuevo más tarde.</p>
                </div>
            </div>
        );
    }

    if (!materia) { // Should be caught by error handling above, but as a fallback
         return (
            <div className="details-view-container">
                 <div className="details-header">
                     <h1 className="details-title"><i className="bi bi-question-circle-fill text-warning"></i> Materia no Encontrada</h1>
                     <button type="button" className="btn-back-to-list" onClick={() => navigate('/materias')}>
                        <i className="bi bi-arrow-left-circle-fill"></i> Volver a Lista
                    </button>
                 </div>
                <div className="notfound-state-fullpage" style={{minHeight: 'auto', background: 'var(--light-yellow)', border: '1px solid var(--yellow)', borderRadius: '15px'}}>
                     <i className="bi bi-search" style={{color: 'var(--orange)'}}></i>
                     <p style={{color: 'var(--dark)', fontWeight: 'bold'}}>No se encontró la materia con el ID proporcionado.</p>
                </div>
            </div>
        );
    }

    // --- Main Component Render ---
    return (
        <div className="details-view-container">
             {/* Header */}
             <div className="details-header">
                 <h1 className="details-title">
                    <i className="bi bi-journal-bookmark-fill"></i>
                    Detalles de la Materia
                 </h1>
                 <button type="button" className="btn-back-to-list" onClick={() => navigate('/materias')}>
                    <i className="bi bi-arrow-left-circle-fill"></i> Volver a Lista
                 </button>
             </div>

            {/* Main Content Card */}
            <div className="details-card-container">
                 {/* Optional distinct header inside the card */}
                 {/*
                 <div className="details-card-header">
                    <h2><i className="bi bi-info-circle-fill"></i> Información Principal</h2>
                 </div>
                 */}
                <div className="details-card-body">
                    {/* General Information Section */}
                    <div className="mb-5"> {/* Add more bottom margin */}
                        <div className="section-header">
                            <h3 className="section-title"><i className="bi bi-info-circle"></i> Información General</h3>
                            {/* Optional: Add Edit button here */}
                            <button
                                className="action-btn-details btn-materia-edit" // Re-use list view style
                                onClick={() => navigate(`/materias/formulario/editar/${id}`)}
                                title="Editar Materia"
                                style={{backgroundColor: 'var(--orange)'}} // Override color if needed
                                >
                                <i className="bi bi-pencil-fill"></i>
                            </button>
                        </div>
                        <ul className="info-list">
                            <li className="info-list-item"><i className="bi bi-hash"></i><strong>ID:</strong> {materia.id}</li>
                            <li className="info-list-item"><i className="bi bi-card-heading"></i><strong>Nombre:</strong> {materia.nombreMateria}</li>
                            <li className="info-list-item"><i className="bi bi-upc-scan"></i><strong>Clave:</strong> {materia.claveMateria}</li>
                            <li className="info-list-item"><i className="bi bi-bar-chart-line-fill"></i><strong>SATCA:</strong> {materia.satca}</li>
                            <li className="info-list-item"><i className="bi bi-building"></i><strong>Carrera:</strong> {materia.carrera}</li>
                            <li className="info-list-item"><i className="bi bi-text-paragraph"></i><strong>Descripción:</strong> {materia.descripcion || <span className="text-muted">No disponible</span>}</li>
                        </ul>
                    </div>

                    <hr style={{ margin: '30px 0' }} />

                    {/* Assigned Maestros Section */}
                    <div className="mb-5">
                        <div className="section-header">
                            <h3 className="section-title"><i className="bi bi-person-video3"></i> Maestros Asignados</h3>
                            <button
                                className="details-action-btn btn-assign" // Specific class for Assign button
                                onClick={handleShowAsignarMaestros}
                            >
                                <i className='bi bi-person-plus-fill'></i> Asignar Maestro
                            </button>
                        </div>
                        {maestros.length === 0 ? (
                            <div className="empty-state">
                                <i className="bi bi-person-video"></i>
                                <p>No hay maestros asignados a esta materia.</p>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th><i className="bi bi-key-fill"></i> Clave</th>
                                            <th><i className="bi bi-person-fill"></i> Nombre</th>
                                            <th><i className="bi bi-mortarboard-fill"></i> Especialidad</th>
                                            <th><i className="bi bi-shield-check"></i> Rol</th>
                                            <th style={{textAlign: 'center'}}><i className="bi bi-gear-fill"></i> Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {maestros.map((maestro) => (
                                            <tr key={maestro.idMaestro}>
                                                <td data-label="Clave:" className="clave-cell">{maestro.claveMaestro}</td>
                                                <td data-label="Nombre:" className="nombre-cell">{maestro.nombre}</td>
                                                <td data-label="Especialidad:"><span className="badge bg-info text-dark">{maestro.especialidad?.nombre || 'N/A'}</span></td>
                                                <td data-label="Rol:"><span className={`badge ${maestro.esTutor ? 'bg-success' : 'bg-secondary'}`}>{maestro.esTutor ? 'TUTOR' : 'REGULAR'}</span></td>
                                                <td data-label="Acciones:">
                                                    <div className="action-buttons-details">
                                                         <button
                                                            className="action-btn-details btn-details-delete"
                                                            onClick={() => handleEliminarMaestro(maestro.idMaestro, maestro.nombre)}
                                                            title="Desasignar maestro"
                                                        >
                                                            <i className="bi bi-person-x-fill"></i>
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

                    <hr style={{ margin: '30px 0' }} />

                    {/* Enrolled Alumnos Section */}
                    <div> {/* Removed mb-5 from last section */}
                         <div className="section-header">
                            <h3 className="section-title"><i className="bi bi-people-fill"></i> Alumnos Inscritos</h3>
                            <button
                                className="details-action-btn btn-inscribe" // Specific class for Inscribe button
                                onClick={handleShowInscribirAlumnos}
                            >
                                <i className='bi bi-person-plus-fill'></i> Inscribir Alumno
                            </button>
                        </div>
                        {alumnos.length === 0 ? (
                            <div className="empty-state">
                                 <i className="bi bi-person-slash"></i>
                                 <p>No hay alumnos inscritos en esta materia.</p>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th><i className="bi bi-person-badge"></i> No. Control</th>
                                            <th><i className="bi bi-person-fill"></i> Nombre Completo</th>
                                            <th><i className="bi bi-envelope-fill"></i> Correo</th>
                                            <th style={{textAlign: 'center'}}><i className="bi bi-gear-fill"></i> Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {alumnos.map((alumno) => (
                                            <tr key={alumno.id}>
                                                <td data-label="No. Control:" className="clave-cell">{alumno.numeroControl}</td>
                                                <td data-label="Nombre:" className="nombre-cell">{`${alumno.nombreAlumno || ''} ${alumno.apellidosAlumno || ''}`.trim()}</td>
                                                <td data-label="Correo:" className="email-cell">{alumno.email}</td>
                                                <td data-label="Acciones:">
                                                     <div className="action-buttons-details">
                                                        <button
                                                            className="action-btn-details btn-details-delete"
                                                            onClick={() => handleEliminarAlumno(alumno.id, `${alumno.nombreAlumno || ''} ${alumno.apellidosAlumno || ''}`.trim())}
                                                            title="Dar de baja alumno"
                                                        >
                                                            <i className="bi bi-person-dash-fill"></i>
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
                </div> {/* End card-body */}
            </div> {/* End details-card-container */}

            {/* --- MODALS (Using Bootstrap classes, styled via CSS overrides) --- */}

            {/* --- ASIGNAR MAESTROS MODAL --- */}
            {showModalMaestros && (
                <>
                    <div className="modal-backdrop fade show" style={{ zIndex: 2010 }}></div>
                    <div className="modal fade show d-block" tabIndex="-1" style={{ zIndex: 2020 }}>
                        <div className="modal-dialog modal-lg modal-dialog-scrollable modal-dialog-centered">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title"><i className="bi bi-person-plus-fill"></i> Asignar Maestros a: {materia.nombreMateria}</h5>
                                    <button type="button" className="btn-close" onClick={limpiarModalMaestros} aria-label="Close" disabled={loadingMaestros}></button>
                                </div>
                                <div className="modal-body">
                                    {/* Search Input */}
                                    <div className="mb-3 position-relative">
                                         <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
                                            <i className="bi bi-search"></i>
                                         </span>
                                        <input
                                            type="text"
                                            className="form-control ps-5" // Padding left for icon
                                            placeholder="Buscar por clave o nombre de maestro..."
                                            value={searchTermMaestros}
                                            onChange={(e) => setSearchTermMaestros(e.target.value)}
                                            disabled={loadingMaestros}
                                        />
                                    </div>
                                    {/* Loading State */}
                                    {loadingMaestros && !maestrosDisponibles.length ? (
                                        <div className="text-center py-5">
                                            <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Cargando...</span></div>
                                            <p className="mt-2 text-muted">Cargando maestros disponibles...</p>
                                        </div>
                                    ) : ( /* List or Empty State */
                                        <div className="list-group">
                                            {filteredMaestrosDisponibles.length === 0 ? (
                                                <div className="list-group-item text-center text-muted py-4">
                                                    <i className="bi bi-person-video" style={{fontSize: '3rem', display: 'block', marginBottom: '10px'}}></i>
                                                    {searchTermMaestros ? "No se encontraron maestros." : "No hay maestros disponibles para asignar."}
                                                </div>
                                            ) : (
                                                filteredMaestrosDisponibles.map(maestro => (
                                                    <label key={maestro.idMaestro} className={`list-group-item list-group-item-action d-flex align-items-center ${maestrosSeleccionados.includes(maestro.idMaestro) ? 'active' : ''}`}>
                                                        <input type="checkbox" className="form-check-input me-3 flex-shrink-0" checked={maestrosSeleccionados.includes(maestro.idMaestro)} onChange={() => toggleSeleccionMaestro(maestro.idMaestro)} aria-label={`Seleccionar ${maestro.nombre}`} disabled={loadingMaestros} />
                                                        <div>
                                                            <strong>{maestro.nombre}</strong> <small className="text-muted">({maestro.claveMaestro})</small>
                                                            <br />
                                                            <small>Especialidad: {maestro.especialidad?.nombre || 'N/A'}</small>
                                                        </div>
                                                    </label>
                                                ))
                                            )}
                                        </div>
                                    )}
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={limpiarModalMaestros} disabled={loadingMaestros}>
                                        <i className="bi bi-x-lg"></i> Cancelar
                                    </button>
                                    <button type="button" className="btn btn-primary" onClick={handleAsignarMaestros} disabled={maestrosSeleccionados.length === 0 || loadingMaestros}>
                                        {loadingMaestros ? (<><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Asignando...</>) : (<><i className="bi bi-check-lg"></i> Asignar Seleccionados</>)}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* --- INSCRIBIR ALUMNOS MODAL --- */}
            {showModalAlumnos && (
                <>
                    <div className="modal-backdrop fade show" style={{ zIndex: 2010 }}></div>
                    <div className="modal fade show d-block" tabIndex="-1" style={{ zIndex: 2020 }}>
                        <div className="modal-dialog modal-lg modal-dialog-scrollable modal-dialog-centered">
                             <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title"><i className="bi bi-person-plus-fill"></i> Inscribir Alumnos en: {materia.nombreMateria}</h5>
                                    <button type="button" className="btn-close" onClick={limpiarModalAlumnos} aria-label="Close" disabled={loadingModalAlumnos}></button>
                                </div>
                                <div className="modal-body">
                                     {/* Search Input */}
                                     <div className="mb-3 position-relative">
                                         <span className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
                                            <i className="bi bi-search"></i>
                                         </span>
                                        <input
                                            type="text"
                                            className="form-control ps-5"
                                            placeholder="Buscar por número de control o nombre..."
                                            value={searchTermAlumnos}
                                            onChange={(e) => setSearchTermAlumnos(e.target.value)}
                                            disabled={loadingModalAlumnos}
                                        />
                                    </div>
                                    {/* Loading State */}
                                    {loadingModalAlumnos && !alumnosDisponibles.length ? (
                                         <div className="text-center py-5">
                                             <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Cargando...</span></div>
                                             <p className="mt-2 text-muted">Cargando alumnos disponibles...</p>
                                         </div>
                                    ) : ( /* List or Empty State */
                                        <div className="list-group">
                                            {filteredAlumnosDisponibles.length === 0 ? (
                                                <div className="list-group-item text-center text-muted py-4">
                                                    <i className="bi bi-person-slash" style={{fontSize: '3rem', display: 'block', marginBottom: '10px'}}></i>
                                                     {searchTermAlumnos ? "No se encontraron alumnos." : "No hay alumnos disponibles para inscribir."}
                                                </div>
                                            ) : (
                                                filteredAlumnosDisponibles.map(alumno => (
                                                    <label key={alumno.id} className={`list-group-item list-group-item-action d-flex align-items-center ${alumnosSeleccionados.includes(alumno.id) ? 'active' : ''}`}>
                                                        <input type="checkbox" className="form-check-input me-3 flex-shrink-0" checked={alumnosSeleccionados.includes(alumno.id)} onChange={() => toggleSeleccionAlumno(alumno.id)} aria-label={`Seleccionar ${alumno.nombreAlumno}`} disabled={loadingModalAlumnos} />
                                                         <div>
                                                            <strong>{alumno.numeroControl}</strong> - {`${alumno.nombreAlumno || ''} ${alumno.apellidosAlumno || ''}`.trim()}
                                                        </div>
                                                    </label>
                                                ))
                                            )}
                                        </div>
                                    )}
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={limpiarModalAlumnos} disabled={loadingModalAlumnos}>
                                         <i className="bi bi-x-lg"></i> Cancelar
                                    </button>
                                    <button type="button" className="btn btn-primary" onClick={handleInscribirAlumnos} disabled={alumnosSeleccionados.length === 0 || loadingModalAlumnos}>
                                       {loadingModalAlumnos ? (<><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Inscribiendo...</>) : (<><i className="bi bi-check-lg"></i> Inscribir Seleccionados</>)}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

        </div> // End details-view-container
    );
};

export default MateriaDetallesComponent;

{/* 
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { obtenerMateriaPorId } from "../services/MateriaService";
import {
  obtenerAlumnosPorMateria,
  obtenerMaestrosPorMateria,
  eliminarAlumnoDeMateria,
  eliminarMaestroDeMateria
} from "../services/MateriaService"; // Agregar esta importación

export const MateriaDetallesComponent = () => {
  const { id } = useParams();
  const [materia, setMateria] = useState(null);
  const [alumnos, setAlumnos] = useState([]);
  const [maestros, setMaestros] = useState([]); // Nuevo estado para maestros
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const [materiaResponse, alumnosResponse, maestrosResponse] = await Promise.all([
          obtenerMateriaPorId(id),
          obtenerAlumnosPorMateria(id),
          obtenerMaestrosPorMateria(id)
        ]);
        
        setMateria(materiaResponse.data);
        setAlumnos(Array.isArray(alumnosResponse.data) ? alumnosResponse.data : []);
        setMaestros(Array.isArray(maestrosResponse.data) ? maestrosResponse.data : []);
      } catch (error) {
        console.error("Error obteniendo los detalles:", error);
        setError("Error al cargar los datos");
      } finally {
        setLoading(false);
      }
    };

    cargarDatos();
  }, [id]);


  if (loading) {
    return (
      <div className="d-flex justify-content-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  if (!materia) {
    return <div className="alert alert-warning">No se encontró la materia</div>;
  }


  // Agregar las funciones de manejo
const handleEliminarMaestro = async (maestroId) => {
  if (window.confirm('¿Está seguro de eliminar este maestro de la materia?')) {
    try {
      await eliminarMaestroDeMateria(id, maestroId);
      // Actualizar la lista de maestros
      const response = await obtenerMaestrosPorMateria(id);
      setMaestros(Array.isArray(response.data) ? response.data : []);
      alert('Maestro eliminado correctamente de la materia');
    } catch (error) {
      console.error('Error al eliminar maestro:', error);
      alert('Error al eliminar el maestro de la materia');
    }
  }
};

const handleEliminarAlumno = async (alumnoId) => {
  if (window.confirm('¿Está seguro de eliminar este alumno de la materia?')) {
    try {
      await eliminarAlumnoDeMateria(id, alumnoId);
      // Actualizar la lista de alumnos
      const response = await obtenerAlumnosPorMateria(id);
      setAlumnos(Array.isArray(response.data) ? response.data : []);
      alert('Alumno eliminado correctamente de la materia');
    } catch (error) {
      console.error('Error al eliminar alumno:', error);
      alert('Error al eliminar el alumno de la materia');
    }
  }
};

  return (
    <div className="container mt-5">
      <div className="card">
        <div className="card-header bg-primary text-white">
          <h2 className="mb-0">Detalles de la materia</h2>
        </div>
        <div className="card-body">

          <div className="row mb-4">
            <div className="col-md-6">
              <ul className="list-group">
                <li className="list-group-item">
                  <strong>ID: </strong> {materia.id}
                </li>
                <li className="list-group-item">
                  <strong>Nombre: </strong> {materia.nombreMateria}
                </li>
                <li className="list-group-item">
                  <strong>Clave: </strong> {materia.claveMateria}
                </li>
                <li className="list-group-item">
                  <strong>SATCA: </strong> {materia.satca}
                </li>
                <li className="list-group-item">
                  <strong>CARRERA: </strong> {materia.carrera}
                </li>
                <li className="list-group-item">
                  <strong>DESCRIPCION: </strong> {materia.descripcion}
                </li>
              </ul>
            </div>
          </div>

          



          // Sección de Maestros Asignados
          <div className="mt-4">
            <h3>Maestros Asignados</h3>
            {maestros.length === 0 ? (
              <div className="alert alert-info">
                No hay maestros asignados a esta materia.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-striped table-hover">
                  <thead className="table-dark">
                    <tr>
                      <th>Clave</th>
                      <th>Nombre</th>
                      <th>Especialidad</th>
                      <th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {maestros.map((maestro) => (
                      <tr key={maestro.idMaestro}>
                        <td>{maestro.claveMaestro}</td>
                        <td>{maestro.nombre}</td>
                        <td>
                          <span className="badge bg-info">
                            {maestro.especialidad?.nombre || 'No especificada'}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${maestro.esTutor ? 'bg-success' : 'bg-secondary'}`}>
                            {maestro.esTutor ? 'TUTOR' : 'NO TUTOR'}
                          </span>
                        </td>
                        <td>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleEliminarMaestro(maestro.idMaestro)}
                          >
                            <i className="bi bi-trash"></i> Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>


          //Sección de Alumnos Inscritos 
          <div className="mt-4">
            <h3>Alumnos Inscritos</h3>
            {alumnos.length === 0 ? (
              <div className="alert alert-info">
                No hay alumnos inscritos en esta materia.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-striped table-hover">
                  <thead className="table-dark">
                    <tr>
                      <th>Número de Control</th>
                      <th>Nombre</th>
                      <th>Correo</th>
                      
                    </tr>
                  </thead>
                  <tbody>
                    {alumnos.map((alumno) => (
                      <tr key={alumno.id}>
                        <td>{alumno.numeroControl}</td>
                        <td>
                          {alumno.nombreAlumno} {alumno.apellidosAlumno}
                        </td>
                        <td>{alumno.email}</td>
                        <td>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleEliminarAlumno(alumno.id)}
                          >
                            <i className="bi bi-trash"></i> Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MateriaDetallesComponent;

*/}