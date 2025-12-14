import React, { useEffect, useState } from 'react';
import { listMaestros, eliminarMaestro } from '../../services/MaestroService'; // Verifica ruta
import { obtenerAlumnosNoAsignados, asignarTutorados, obtenerTutoradosPorTutor, eliminarTutorado, obtenerRelacionTutorTutorado } from '../../services/TutoriaService'; // Verifica ruta
import { listarAulaHorarios } from '../../services/AulaHorarioService';
import { actualizarMaestro } from '../../services/MaestroService';
import { descargarPdfDesdeTemplate } from '../../services/AsignacionPdfService';
import { TutoradosContent } from './ListTutoradosTutor';
import { useNavigate } from 'react-router-dom';
import './ListMaestrosTutores.css';
import ModalPortal from './ModalPortal';

import { listCarreras } from '../../services/CarreraService'; 




export const ListMaestrosTutoresComponent = () => {
    const [maestrosTutores, setMaestrosTutores] = useState([]);
    const [carreras, setCarreras] = useState([]);
    const [filtroCarrera, setFiltroCarrera] = useState('');
    const [showModalTutorados, setShowModalTutorados] = useState(false);
    const [alumnosDisponibles, setAlumnosDisponibles] = useState([]);
    const [alumnosSeleccionados, setAlumnosSeleccionados] = useState([]);
    const [tutorSeleccionado, setTutorSeleccionado] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [loadingAlumnos, setLoadingAlumnos] = useState(false);
    const navigate = useNavigate();
    const [showModalVerTutorados, setShowModalVerTutorados] = useState(false);
    const [tutoradosDelMaestro, setTutoradosDelMaestro] = useState([]);
    const [tutorSeleccionadoNombre, setTutorSeleccionadoNombre] = useState('');
    // Estados para crear tutoria desde el modal padre (independiente)
    const [showCrearTutoriaParent, setShowCrearTutoriaParent] = useState(false);
    const [selectedAlumnoCrearParent, setSelectedAlumnoCrearParent] = useState(null);
    const [fechaTutoriaParent, setFechaTutoriaParent] = useState(() => new Date().toISOString().slice(0,10));
    const [motivoTutoriaParent, setMotivoTutoriaParent] = useState('');
    const [submittingTutoriaParent, setSubmittingTutoriaParent] = useState(false);
    const [loadingTutores, setLoadingTutores] = useState(true); // Estado de carga para la lista principal
    const [showModalAula, setShowModalAula] = useState(false);
    // Almacena el id del tutor cuya asignación se está descargando (null = ninguno)
    const [downloadingAsignacionId, setDownloadingAsignacionId] = useState(null);
    const [aulasHorario, setAulasHorario] = useState([]);
    const [aulaSeleccionada, setAulaSeleccionada] = useState(null);
    const [tutorParaAula, setTutorParaAula] = useState(null);

    useEffect(() => {
        cargarMaestrosTutores();
        cargarCarreras();
    }, []);

    // Nota: `ModalPortal` gestiona la clase `modal-open` y el backdrop.
    


    const handleShowAsignarAula = async (tutor) => {
        setTutorParaAula(tutor);
        setShowModalAula(true);
        try {
            const response = await listarAulaHorarios();
            // Tomar todas las aulas y filtrar solo las que están libres (disponible === true)
            // pero asegurarnos de incluir la que el tutor ya tenga asignada (si aplica)
            const todas = response.data || [];
            const actualId = tutor.idAulaHorario || tutor.aulaHorario?.idAulaHorario || tutor.aulaHorario?.id || tutor.aulaHorario?.idAula || null;
            const opciones = todas.filter(aula => {
                // incluir si está marcada como disponible (libre)
                if (aula.disponible === true) return true;
                // o incluir si es la actual del tutor (aunque no esté marcada disponible)
                return actualId && (String(aula.id) === String(actualId) || String(aula.idAulaHorario) === String(actualId));
            });
            setAulasHorario(opciones);
            // Preseleccionar (usar string porque <select> trabaja con strings)
            setAulaSeleccionada(actualId ? String(actualId) : "");
        } catch (error) {
            console.error("Error al cargar aulas horario:", error);
            alert("Error al cargar aulas horario disponibles");
        }
    };


    const handleAsignarAula = async () => {
        if (!tutorParaAula) return;

        if (!aulaSeleccionada) {
            alert("Selecciona un aula horario antes de continuar");
            return;
        }

        try {
            const idSeleccion = aulaSeleccionada ? parseInt(aulaSeleccionada, 10) : null;
            const updatedTutor = {
                ...tutorParaAula,
                idAulaHorario: idSeleccion
            };
            await actualizarMaestro(tutorParaAula.idMaestro, updatedTutor);
            alert("Aula-Horario asignada correctamente");
            setShowModalAula(false);
            cargarMaestrosTutores(); // Recarga la tabla
        } catch (error) {
            console.error("Error al asignar aula-horario:", error);
            alert("Error al asignar el aula-horario");
        }
    };

    // Permite desasignar el aula-horario actualmente asignada al tutor
    const handleDesasignarAula = async () => {
        if (!tutorParaAula) return;
        const idActual = tutorParaAula.idAulaHorario || tutorParaAula.aulaHorario?.idAulaHorario || tutorParaAula.aulaHorario?.id || tutorParaAula.aulaHorario?.idAula || null;
        if (!idActual) return;
        if (!window.confirm("¿Estás seguro de desasignar el aula-horario de este tutor?\nEsto dejará el aula disponible.")) return;
        try {
            const updatedTutor = {
                ...tutorParaAula,
                idAulaHorario: null
            };
            await actualizarMaestro(tutorParaAula.idMaestro, updatedTutor);
            alert('Aula-horario desasignada correctamente');
            setShowModalAula(false);
            cargarMaestrosTutores();
        } catch (error) {
            console.error('Error al desasignar el aula-horario:', error);
            alert('Error al desasignar el aula-horario');
        }
    };

    const closeModalAula = () => {
        setShowModalAula(false);
    };

    // Helper para obtener el objeto aula actual, buscando en el listado de aulas si es necesario
    const getCurrentAula = () => {
        if (!tutorParaAula) return null;
        const nested = tutorParaAula.aulaHorario;
        if (nested && (nested.id || nested.idAulaHorario || nested.nombre || nested.nombreAula)) return nested;
        const idActual = tutorParaAula.idAulaHorario || tutorParaAula.aulaHorario?.idAulaHorario || tutorParaAula.aulaHorario?.id || tutorParaAula.aulaHorario?.idAula || null;
        if (!idActual) return null;
        return aulasHorario.find(a => String(a.id) === String(idActual)) || null;
    };

    const cargarCarreras = () => {
        listCarreras()
            .then(response => setCarreras(response.data))
            .catch(error => console.error("Error cargando carreras:", error));
    };

    function cargarMaestrosTutores() {
        setLoadingTutores(true); // Inicia carga de tutores
        listMaestros()
            .then((response) => {
                const tutores = response.data.filter(maestro => maestro.esTutor);
                setMaestrosTutores(tutores);
                setLoadingTutores(false); // Finaliza carga de tutores
            })
            .catch((error) => {
                console.error("Error al cargar maestros tutores:", error);
                setLoadingTutores(false);
            });
    }

    function deleteMaestro(id) {
        if (window.confirm("¿Estás seguro de eliminar este tutor (esto no elimina a sus tutorados)?")) { // Aclaración
            eliminarMaestro(id)
                .then(() => {
                    alert("Tutor eliminado correctamente");
                    cargarMaestrosTutores();
                })
                .catch(error => console.error("Error eliminando tutor:", error));
        }
    }

    const handleRemoveTutorado = async (alumnoId) => {
        if (!tutorSeleccionado) return; // Seguridad
        if (window.confirm("¿Estás seguro desasignar este alumno del tutor?")) {
            setLoadingAlumnos(true); // Muestra carga mientras elimina
            try {
                await eliminarTutorado(tutorSeleccionado, alumnoId); // Asume que este servicio desasigna
                // Actualizar la lista de tutorados del modal actual
                const response = await obtenerTutoradosPorTutor(tutorSeleccionado);
                setTutoradosDelMaestro(response.data || []);
                alert('Alumno desasignado correctamente');
            } catch (error) {
                console.error('Error al desasignar tutorado:', error);
                alert('Error al desasignar el tutorado');
            } finally {
                setLoadingAlumnos(false);
            }
        }
    };

    const handleShowVerTutorados = (tutor) => {
        // Abrir modal con los tutorados del tutor seleccionado (antes abría una vista nueva)
        setTutorSeleccionado(tutor.idMaestro);
        setTutorSeleccionadoNombre(`${tutor.nombre || ''} ${tutor.apellidoPaterno || ''} ${tutor.apellidoMaterno || ''}`.trim());
        // Cargar tutorados para este tutor y abrir modal
        obtenerTutoradosPorTutor(tutor.idMaestro)
            .then(resp => setTutoradosDelMaestro(resp.data || []))
            .catch(err => { console.error('Error cargando tutorados del maestro desde padre', err); setTutoradosDelMaestro([]); })
            .finally(() => setShowModalVerTutorados(true));
    };

    // Descargar PDF de asignación por ID de tutor (asignacion/lista de asistencia)
    const descargarPdfAsignacion = async (idTutor) => {
        if (!idTutor) return;
        try {
            setDownloadingAsignacionId(idTutor);
            const resp = await descargarPdfDesdeTemplate(idTutor);
            // resp.data es un blob
            const blob = new Blob([resp.data], { type: 'application/pdf' });
            // Intentar obtener filename desde headers
            let filename = `Asignacion_${idTutor}.pdf`;
            const cd = resp.headers && (resp.headers['content-disposition'] || resp.headers['Content-Disposition']);
            if (cd) {
                const match = /filename="?([^";]+)"?/.exec(cd);
                if (match && match[1]) filename = match[1];
            }
            const blobUrl = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = blobUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            console.error('Error descargando PDF de asignación:', error);
            alert('Ocurrió un error al descargar el PDF de asignación.');
        } finally {
            // Limpiar estado de descarga
            setTimeout(() => setDownloadingAsignacionId(null), 200); // pequeño retardo para suavizar UI
        }
    };


    const handleShowAsignarTutorados = async (tutor) => {
        setTutorSeleccionado(tutor.idMaestro);
         setTutorSeleccionadoNombre(`${tutor.nombre} ${tutor.apellidoPaterno || ''} ${tutor.apellidoMaterno || ''}`.trim());
        setLoadingAlumnos(true);
        setAlumnosSeleccionados([]); // Resetea selección
        setSearchTerm(''); // Resetea búsqueda
        setShowModalTutorados(true); // Abre modal
        try {
            const response = await obtenerAlumnosNoAsignados();
            setAlumnosDisponibles(response.data || []);
        } catch (error) {
            console.error('Error al cargar alumnos:', error);
            setAlumnosDisponibles([]);
            alert('Error al cargar los alumnos disponibles');
        } finally {
            setLoadingAlumnos(false);
        }
    };

    const handleAsignarTutorados = async () => {
        if (!tutorSeleccionado || alumnosSeleccionados.length === 0) return;
        setLoadingAlumnos(true); // Indica carga durante la asignación
        try {
            await asignarTutorados(tutorSeleccionado, alumnosSeleccionados);
            alert('Tutorados asignados correctamente');
            setShowModalTutorados(false); // Cierra modal al éxito
            // Opcional: Recargar tutores o alguna indicación visual
        } catch (error) {
            console.error('Error al asignar tutorados:', error);
            alert('Error al asignar los tutorados seleccionados');
            setLoadingAlumnos(false); // Quita carga si hay error
        }
        // setLoadingAlumnos(false) se maneja implícitamente al cerrar el modal si no hay error
    };

    const toggleSeleccionAlumno = (alumnoId) => {
        setAlumnosSeleccionados(prev =>
            prev.includes(alumnoId)
                ? prev.filter(id => id !== alumnoId)
                : [...prev, alumnoId]
        );
    };

    const filteredAlumnos = alumnosDisponibles.filter(alumno => {
        const coincideBusqueda = `${alumno.nombreAlumno} ${alumno.apellidosAlumno} ${alumno.numeroControl}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const coincideCarrera = !filtroCarrera || alumno.idCarrera === parseInt(filtroCarrera);

        return coincideBusqueda && coincideCarrera;
    });

    // Selecciona los primeros N alumnos del listado filtrado (o menos si hay menos disponibles)
    const selectFirstN = (n) => {
        const ids = filteredAlumnos.slice(0, n).map(a => a.id);
        setAlumnosSeleccionados(ids);
    };

    const clearSelection = () => setAlumnosSeleccionados([]);

    /*
    const filteredAlumnos = alumnosDisponibles.filter(alumno =>
        `${alumno.nombreAlumno} ${alumno.apellidosAlumno} ${alumno.numeroControl}` // Buscar por nombre, apellido o no. control
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );
    */

    const closeModalAsignar = () => {
        setShowModalTutorados(false);
    };
    const closeModalVer = () => {
        setShowModalVerTutorados(false);
    };

    // Función robusta para crear una tutoria individual desde el modal del padre
    const crearTutoriaIndividualParent = async () => {
        if (!tutorSeleccionado || !selectedAlumnoCrearParent) return;
        if (!fechaTutoriaParent) { alert('Selecciona una fecha para la tutoría'); return; }
        setSubmittingTutoriaParent(true);
        try {
            // 1) Intentar obtener la relación exacta usando un endpoint que busque por maestro+alumno.
            // Si el backend no expone ese endpoint o responde 404/500, caemos al fallback que lista tutorados del tutor.
            let relationId = null;
            try {
                const respRel = await obtenerRelacionTutorTutorado(tutorSeleccionado, selectedAlumnoCrearParent.id);
                // Esperamos un objeto con la relación o 200 vacío si no existe. Aceptamos distintas formas de id.
                const rel = respRel?.data;
                if (rel) {
                    relationId = rel.idTutoria ?? rel.idTutorado ?? rel.id ?? rel.id_tutoria ?? null;
                }
            } catch (errRel) {
                // si falla (404, 500, CORS, etc.) intentamos el fallback ya existente
                console.warn('No se pudo obtener relación directa (relacion/{maestro}/{alumno}), se usará fallback por lista de tutorados:', errRel);
                try {
                    const respList = await obtenerTutoradosPorTutor(tutorSeleccionado);
                    const list = respList?.data || [];
                    if (Array.isArray(list) && list.length > 0) {
                        const found = list.find(r => {
                            const alumnoObj = r?.alumno ?? r?.alumnoTutoria ?? r?.alumnoTutorado ?? r?.alumno;
                            const alumnoId = alumnoObj?.id ?? alumnoObj?.idAlumno ?? null;
                            return Number(alumnoId) === Number(selectedAlumnoCrearParent.id);
                        });
                        if (found) {
                            relationId = found.idTutoria ?? found.id ?? found.id_tutoria ?? found.idTutorado ?? null;
                        }
                    }
                } catch (err2) {
                    console.warn('Fallback obtenerTutoradosPorTutor falló también', err2);
                }
            }

            // 2) Crear relación si no existe
            if (!relationId) {
                const payloadRel = { maestro: { idMaestro: Number(tutorSeleccionado) }, alumno: { id: Number(selectedAlumnoCrearParent.id) } };
                const createRelResp = await fetch('http://localhost:8082/api/tutorias', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payloadRel) });
                if (!createRelResp.ok) {
                    const txt = await createRelResp.text();
                    console.error('POST /api/tutorias failed', createRelResp.status, txt);
                    // Si el backend indica que ya existe la relación, intentamos recuperarla desde obtenerTutoradosPorTutor
                    if (txt && txt.toString().toLowerCase().includes('ya existe')) {
                        try {
                            const respList = await obtenerTutoradosPorTutor(tutorSeleccionado);
                            const list = respList.data || [];
                            const found2 = (list || []).find(r => {
                                // r puede tener estructura tutorTutorado with alumno nested
                                const alumnoObj = r?.alumno ?? r?.alumnoTutoria ?? r?.alumnoTutorado ?? r?.alumno;
                                const alumnoId = alumnoObj?.id ?? alumnoObj?.idAlumno ?? null;
                                return Number(alumnoId) === Number(selectedAlumnoCrearParent.id);
                            });
                            if (found2) {
                                relationId = found2.idTutoria ?? found2.id ?? found2.id_tutoria ?? found2.idTutorado ?? null;
                            }
                        } catch (err2) {
                            console.warn('No se pudo recuperar relación desde obtenerTutoradosPorTutor tras error de existencia', err2);
                        }
                    }
                    if (!relationId) {
                        throw new Error(`Error creando relación Tutor-Tutorado: ${createRelResp.status} ${txt}`);
                    }
                } else {
                    const created = await createRelResp.json();
                    relationId = created.idTutoria ?? created.id ?? created.id_tutoria ?? null;
                }
            }

            if (!relationId) throw new Error('No se pudo obtener ni crear la relación Tutor-Tutorado');

            // 3) Crear la tutoria individual
            const payloadTutoria = { fecha: fechaTutoriaParent, motivoTutoria: motivoTutoriaParent || 'Sin motivo especificado', idTutorTutorado: relationId };
            const createTutResp = await fetch('http://localhost:8082/api/tutorias-individuales', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payloadTutoria) });
            if (!createTutResp.ok) {
                const txt = await createTutResp.text();
                console.error('POST /api/tutorias-individuales failed', createTutResp.status, txt);
                throw new Error(`Error creando tutoria individual: ${createTutResp.status} ${txt}`);
            }

            alert('Tutoría individual creada correctamente');
            setShowCrearTutoriaParent(false);
            // refrescar lista de tutorados
            const resp2 = await obtenerTutoradosPorTutor(tutorSeleccionado);
            setTutoradosDelMaestro(resp2.data || []);
        } catch (err) {
            console.error('Error creando tutoría individual desde padre:', err);
            alert('Error al crear la tutoría individual: ' + (err.message || '')); 
        } finally {
            setSubmittingTutoriaParent(false);
        }
    };


    return (
        // Contenedor principal con clase específica
        <div className="list-tutor-container">
            {/* Encabezado */}
            <div className="list-tutor-header">
                <h2 className="list-tutor-title">
                    <i className='bx bxs-user-check'></i> {/* Icono para Tutores */}
                    Lista de Tutores
                </h2>
                {/* Botón para añadir maestro (que luego se puede marcar como tutor) */}
                <button
                    type="button"
                    className="btn-add-tutor" // Clase específica
                    onClick={() => navigate('/maestros/formulario')} // Va al form de maestro
                >
                    <i className='bx bx-user-plus'></i> Nuevo Maestro
                </button>
            </div>

            {/* Contenedor de la tabla */}
            <div className="data-table-container">
                {loadingTutores ? (
                    <div className="loading-state">
                        <i className='bx bx-loader-alt bx-spin'></i>
                        Cargando tutores...
                    </div>
                ) : maestrosTutores.length === 0 ? (
                    <div className="empty-state">
                        <i className='bx bx-user-voice'></i> {/* Icono diferente */}
                        No hay maestros marcados como tutores.
                    </div>
                ) : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th><i className='bx bx-hash'></i>Clave</th>
                                <th><i className='bx bxs-user'></i>Nombre</th>
                                <th><i className='bx bx-task'></i>Estado</th>
                                <th><i className='bx bx-cog'></i>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {maestrosTutores.map((tutor) => (
                                <tr key={tutor.idMaestro}>
                                    <td data-label="Clave">{tutor.claveMaestro}</td>
                                    <td data-label="Nombre">{`${tutor.nombre || ''} ${tutor.apellidoPaterno || ''} ${tutor.apellidoMaterno || ''}`.trim()}</td>
                                    
                                    <td data-label="Estado">
                                        {/* Siempre serán tutores aquí, así que mostramos un badge fijo */}
                                        <span className="badge badge-status-tutor">
                                            TUTOR ACTIVO
                                        </span>
                                    </td>
                                    <td data-label="Acciones">
                                        <div className="action-buttons-tutor">
                                            <button
                                                className="action-btn-tutor btn-tutor-assign"
                                                onClick={() => handleShowAsignarTutorados(tutor)}
                                                title="Asignar Tutorados"
                                            >
                                                <i className="bx bx-user-plus"></i> {/* Icono de asignar */}
                                            </button>
                                            <button
                                                className="action-btn-tutor btn-tutor-view"
                                                onClick={() => handleShowVerTutorados(tutor)}
                                                title="Ver Tutorados Asignados"
                                            >
                                                <i className="bx bx-group"></i> {/* Icono de grupo */}
                                            </button>

                                            {/* Botón para descargar lista/asignación en PDF por tutor */}
                                            <button
                                                className={`action-btn-tutor btn-tutor-download ${downloadingAsignacionId === tutor.idMaestro ? 'loading' : ''}`}
                                                onClick={() => descargarPdfAsignacion(tutor.idMaestro)}
                                                title="Descargar Lista (PDF)"
                                                disabled={downloadingAsignacionId === tutor.idMaestro}
                                            >
                                                {/* Mostrar icono o spinner según estado */}
                                                {downloadingAsignacionId === tutor.idMaestro ? (
                                                    <span className="btn-spinner" aria-hidden></span>
                                                ) : (
                                                    <>
                                                        <svg className="btn-pdf-icon" viewBox="0 0 24 24" aria-hidden>
                                                            <path d="M6 2h9l5 5v15a0 0 0 0 1 0 0H6a0 0 0 0 1 0 0V2a0 0 0 0 1 0 0z" fill="currentColor" opacity="0.9"/>
                                                            <path d="M15 2v5h5" fill="currentColor" opacity="0.6"/>
                                                            <path d="M8.25 17.5c.83 0 1.5-.67 1.5-1.5v-1c0-.83-.67-1.5-1.5-1.5H7v4h1.25zm-.25-1v-2h.25c.14 0 .25.11.25.25v1.5A.25.25 0 0 1 8.25 16H8zM12 17.5c.83 0 1.5-.67 1.5-1.5v-2a.5.5 0 0 0-1 0v2a.5.5 0 0 1-1 0v-2a.5.5 0 0 0-1 0v2c0 .83.67 1.5 1.5 1.5zm3.75 0c.83 0 1.5-.67 1.5-1.5v-.5c0-.83-.67-1.5-1.5-1.5H15v4h.75zm-.25-1v-2h.25c.14 0 .25.11.25.25v1.5a.25.25 0 0 1-.25.25H15.5z" fill="#ffffff"/>
                                                        </svg>
                                                        <span className="btn-label">PDF</span>
                                                    </>
                                                )}
                                            </button>

                                            {/* 🔹 Nuevo botón para aula-horario */}
                                            <button
                                                className={`action-btn-tutor ${tutor.aulaHorario ? 'btn-change-aula' : 'btn-assign-aula'}`}
                                                onClick={() => handleShowAsignarAula(tutor)}
                                                title={tutor.aulaHorario ? 'Cambiar Aula-Horario' : 'Asignar Aula-Horario'}
                                            >
                                                <i className={tutor.aulaHorario ? 'bx bx-edit-alt' : 'bx bx-plus-circle'}></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Modal: Ver Tutorados */}
            {showModalVerTutorados && (
                <ModalPortal open={showModalVerTutorados} onClose={closeModalVer}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Tutorados de {tutorSeleccionadoNombre}</h5>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                    <button type="button" className={`btn-icon-small ${downloadingAsignacionId === tutorSeleccionado ? 'loading' : ''}`} onClick={() => descargarPdfAsignacion(tutorSeleccionado)} disabled={downloadingAsignacionId === tutorSeleccionado} title="Descargar lista (PDF)">
                                        {downloadingAsignacionId === tutorSeleccionado ? <span className="btn-spinner" aria-hidden></span> : <i className="bx bx-file-pdf"></i>}
                                    </button>
                                    <button type="button" className="btn-close" onClick={closeModalVer}></button>
                                </div>
                            </div>
                            <div className="modal-body">
                                <TutoradosContent
                                    tutorados={tutoradosDelMaestro}
                                    loading={loadingAlumnos}
                                    onRemove={handleRemoveTutorado}
                                    onOpenCrearTutoria={(e, alumno) => {
                                        if (e && e.stopPropagation) e.stopPropagation();
                                        setSelectedAlumnoCrearParent(alumno);
                                        setFechaTutoriaParent(new Date().toISOString().slice(0,10));
                                        setMotivoTutoriaParent('');
                                        setShowCrearTutoriaParent(true);
                                    }}
                                />
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn-modal-secondary" onClick={closeModalVer}>Cerrar</button>
                            </div>
                        </div>
                    </div>
                </ModalPortal>
            )}

            {/* Modal: Crear Tutoria Individual (montado en portal separado) */}
            {showCrearTutoriaParent && (
                <ModalPortal open={showCrearTutoriaParent} onClose={() => setShowCrearTutoriaParent(false)}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Crear Tutoria Individual para {selectedAlumnoCrearParent ? `${selectedAlumnoCrearParent.nombreAlumno || ''} ${selectedAlumnoCrearParent.apellidosAlumno || ''}`.trim() : ''}</h5>
                                <button type="button" className="btn-close" onClick={() => setShowCrearTutoriaParent(false)}></button>
                            </div>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label>Fecha</label>
                                    <input type="date" className="form-control" value={fechaTutoriaParent} onChange={(e) => setFechaTutoriaParent(e.target.value)} />
                                </div>
                                <div className="form-group" style={{ marginTop: '8px' }}>
                                    <label>Motivo</label>
                                    <textarea className="form-control" rows={3} value={motivoTutoriaParent} onChange={(e) => setMotivoTutoriaParent(e.target.value)} />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn-modal-secondary" onClick={() => setShowCrearTutoriaParent(false)}>Cancelar</button>
                                <button type="button" className="btn-modal-primary" onClick={crearTutoriaIndividualParent} disabled={submittingTutoriaParent}>{submittingTutoriaParent ? 'Creando...' : 'Crear Tutoria'}</button>
                            </div>
                        </div>
                    </div>
                </ModalPortal>
            )}


            {/* ---------- MODAL ASIGNAR TUTORADOS ---------- */}
            {showModalTutorados && (
                <ModalPortal open={showModalTutorados} onClose={closeModalAsignar}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    <i className='bx bx-user-plus'></i> Asignar Tutorados a {tutorSeleccionadoNombre}
                                </h5>
                                <button type="button" className="btn-close" onClick={closeModalAsignar}></button>
                            </div>
                            <div className="modal-body">
                                <div className="filters-container" style={{ marginBottom: '15px', display: 'flex', gap: '10px' }}>
                                    <div className="filter-item" style={{ flex: 1 }}>
                                        <label htmlFor="filtroCarreraModal">Carrera:</label>
                                        <select
                                            id="filtroCarreraModal"
                                            className="form-select"
                                            value={filtroCarrera}
                                            onChange={(e) => setFiltroCarrera(e.target.value)}
                                        >
                                            <option value="">Todas</option>
                                            {carreras.map(carrera => (
                                                <option key={carrera.idCarrera} value={carrera.idCarrera}>
                                                    {carrera.nombre}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="filter-item" style={{ flex: 1 }}>
                                        <label htmlFor="busquedaAlumno">Buscar:</label>
                                        <input
                                            id="busquedaAlumno"
                                            type="text"
                                            className="search-input"
                                            placeholder="Nombre o No. Control..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Acciones de selección rápida */}
                                <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                                    <button type="button" className="btn-modal-secondary" onClick={() => selectFirstN(15)} disabled={loadingAlumnos || (filteredAlumnos || []).length === 0}>
                                        Seleccionar primeros 15
                                    </button>
                                    <button type="button" className="btn-modal-secondary" onClick={clearSelection} disabled={(alumnosSeleccionados || []).length === 0}>
                                        Limpiar selección
                                    </button>
                                </div>

                                {loadingAlumnos ? (
                                    <div className="loading-state modal-loading">
                                        <i className='bx bx-loader-alt bx-spin'></i> Cargando alumnos disponibles...
                                    </div>
                                ) : (
                                    <div className="alumnos-list-container">
                                        {filteredAlumnos.length === 0 ? (
                                            <div className="empty-state modal-empty">
                                                <i className='bx bx-search-alt-2'></i>
                                                {searchTerm || filtroCarrera
                                                    ? "No se encontraron alumnos con ese filtro."
                                                    : "No hay alumnos sin tutor asignado."}
                                            </div>
                                        ) : (
                                            <table className="table table-hover table-striped table-sm">
                                                <thead>
                                                    <tr>
                                                        <th style={{width: '8%'}}>#</th>
                                                        <th>Nombre</th>
                                                        <th style={{width: '18%'}}>No. Control</th>
                                                        <th style={{width: '18%'}}>Carrera</th>
                                                        <th style={{width: '10%'}}>Seleccionar</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {filteredAlumnos.map((alumno, idx) => (
                                                        <tr key={alumno.id} className={alumnosSeleccionados.includes(alumno.id) ? 'selected-row' : ''}>
                                                            <td>{idx + 1}</td>
                                                            <td>{`${alumno.nombreAlumno || ''} ${alumno.apellidosAlumno || ''}`.trim()}</td>
                                                            <td>{alumno.numeroControl}</td>
                                                            <td>{alumno.abreviaturaCarrera || alumno.nombreCarrera || '-'}</td>
                                                            <td>
                                                                <input
                                                                    type="checkbox"
                                                                    aria-label={`Seleccionar alumno ${alumno.nombreAlumno}`}
                                                                    checked={alumnosSeleccionados.includes(alumno.id)}
                                                                    onChange={() => toggleSeleccionAlumno(alumno.id)}
                                                                />
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="modal-footer">
                                <button type="button" className="btn-modal-secondary" onClick={closeModalAsignar}>
                                    Cancelar
                                </button>
                                <button
                                    type="button"
                                    className="btn-modal-primary"
                                    onClick={handleAsignarTutorados}
                                    disabled={alumnosSeleccionados.length === 0 || loadingAlumnos}
                                >
                                    {loadingAlumnos ? 'Asignando...' : `Asignar ${alumnosSeleccionados.length} Seleccionados`}
                                </button>
                            </div>
                        </div>
                    </div>
                </ModalPortal>
            )}


            {showModalAula && (
                <ModalPortal open={showModalAula} onClose={closeModalAula}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    <i className="bx bx-building-house"></i> {tutorParaAula?.aulaHorario ? "Cambiar Aula-Horario" : "Asignar Aula-Horario"}
                                </h5>
                                <button type="button" className="btn-close" onClick={closeModalAula}></button>
                            </div>
                            <div className="modal-body">
                                {(() => {
                                    const current = getCurrentAula();
                                    if (!current) return null;
                                    return (
                                        <div className="current-aula-info" style={{ marginBottom: '10px', padding: '8px', background: '#f8f9fa', borderRadius: '6px' }}>
                                            <strong>Aula actual:</strong>
                                            <div style={{ fontSize: '14px', marginTop: '6px' }}>
                                                {current.nombreAula || current.nombre || `ID ${current.id || current.idAulaHorario || ''}`}<br />
                                                {current.diaSemana ? `${current.diaSemana} - ${current.horaInicio || ''} a ${current.horaFin || ''}` : null}
                                            </div>
                                        </div>
                                    );
                                })()}

                                {aulasHorario.length === 0 ? (
                                    <div className="empty-state modal-empty">
                                        <i className="bx bx-error"></i> No hay aulas-horario disponibles.
                                    </div>
                                ) : (
                                    <select
                                        className="form-select"
                                        value={aulaSeleccionada || ""}
                                        onChange={(e) => setAulaSeleccionada(e.target.value)}
                                    >
                                        <option value="">Seleccione un aula-horario disponible</option>
                                        {aulasHorario.map((aula) => (
                                            <option key={aula.id} value={aula.id}>
                                                {aula.nombreAula || aula.nombre} - {aula.diaSemana || ''} : {aula.horaInicio || ''} {aula.horaFin ? `a ${aula.horaFin}` : ''}
                                            </option>
                                        ))}
                                    </select>
                                )}
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn-modal-secondary" onClick={closeModalAula}>
                                    Cancelar
                                </button>
                                {getCurrentAula() && (
                                    <button
                                        type="button"
                                        className="btn-modal-danger"
                                        onClick={handleDesasignarAula}
                                        style={{ marginRight: '8px' }}
                                    >
                                        Desasignar Aula
                                    </button>
                                )}
                                <button
                                    type="button"
                                    className="btn-modal-primary"
                                    onClick={handleAsignarAula}
                                    disabled={!aulaSeleccionada}
                                >
                                    Guardar
                                </button>
                            </div>
                        </div>
                    </div>
                </ModalPortal>
            )}


        </div>
    );
};

export default ListMaestrosTutoresComponent;