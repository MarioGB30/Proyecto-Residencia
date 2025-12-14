import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
// Ajusta las rutas según la estructura de tu proyecto
import { getDetallesActividad } from '../../services/ActividadService';
import { listEvidencias } from '../../services/EvidenciaService'; // Mantener si se usa, aunque no directamente en los modales modificados
import { agregarEvidenciasActividad, obtenerEvidenciasNoAsignadas, eliminarEvidenciaActividad } from '../../services/ActividadEvidenciaService';
import { agregarMaterialActividad, obtenerMaterialesNoAsignados, eliminarMaterialActividad } from '../../services/ActividadMaterialService';
import { agregarResponsableActividad, obtenerResponsablesNoAsignados, eliminarResponsableActividad } from '../../services/ActividadResponsableService';
import { obtenerListasPorActividad, crearListaAsistencia, eliminarListaAsistencia } from '../../services/ListaAsistenciaService';
import { obtenerDetallesPorLista, guardarDetalleAsistencia, actualizarAsistencia } from '../../services/DetalleAsistenciaService';
import generarPdfLista from '../../utils/ListaAsistenciaPdf';
import { listMaestrosTutores } from '../../services/MaestroService';
import { getTutorIdFromToken } from '../../services/ActividadTutorService';
import { AuthContext } from '../../context/AuthContext';
import Modal from '../Modal/Modal';
// Se removieron las funciones de alumnos según solicitud
import { descargarPdfDesdeTemplate } from '../../services/PdfService';
// Importa SÓLO el archivo CSS que contiene TODOS los estilos necesarios (página + modales)
import './DetallesActividad.css';
// REMOVE this if it exists: import '../../detalles.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import ModalPortal from '../TutoriaComponent/ModalPortal';

// --- Componente ---
const DetallesActividadComponent = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const authContext = useContext(AuthContext);
    const user = authContext?.user || null;
    const isTutor = user?.role === 'ROLE_TUTOR' || user?.role === 'TUTOR';
    const tutorId = getTutorIdFromToken();

    // Estado principal
    const [detalles, setDetalles] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [modal, setModal] = useState({ show: false, title: '', message: '', type: 'info' });

    // Estados individuales para cada modal (como en tu código original)
    const [showModal, setShowModal] = useState(false);
    const [evidenciasDisponibles, setEvidenciasDisponibles] = useState([]);
    const [evidenciasSeleccionadas, setEvidenciasSeleccionadas] = useState([]);
    const [loadingEvidencias, setLoadingEvidencias] = useState(false);
    const [showModalEliminar, setShowModalEliminar] = useState(false);
    const [evidenciaAEliminar, setEvidenciaAEliminar] = useState(null);

    const [showModalMaterial, setShowModalMaterial] = useState(false);
    const [materialesDisponibles, setMaterialesDisponibles] = useState([]);
    const [materialesSeleccionados, setMaterialesSeleccionados] = useState([]);
    const [loadingMateriales, setLoadingMateriales] = useState(false);
    const [showModalEliminarMaterial, setShowModalEliminarMaterial] = useState(false);
    const [materialAEliminar, setMaterialAEliminar] = useState(null);

    const [showModalResponsable, setShowModalResponsable] = useState(false);
    const [responsablesDisponibles, setResponsablesDisponibles] = useState([]);
    const [responsablesSeleccionados, setResponsablesSeleccionados] = useState([]);
    const [loadingResponsables, setLoadingResponsables] = useState(false);
    const [showModalEliminarResponsable, setShowModalEliminarResponsable] = useState(false);
    const [responsableAEliminar, setResponsableAEliminar] = useState(null);
    // Listas de Asistencia
    const [listasAsistencia, setListasAsistencia] = useState([]);
    const [loadingListas, setLoadingListas] = useState(false);
    const [errorListas, setErrorListas] = useState(null);
    // Detalles por lista (tutorados y asistencia)
    const [detallesPorLista, setDetallesPorLista] = useState({}); // { [idLista]: [detalleDto,...] }
    const [loadingDetallesLista, setLoadingDetallesLista] = useState({}); // { [idLista]: boolean }
    const [expandedListas, setExpandedListas] = useState([]); // ids de listas expandidas
    // Crear nueva lista
    const [showModalNuevaLista, setShowModalNuevaLista] = useState(false);
    const [tutoresDisponibles, setTutoresDisponibles] = useState([]);
    const [loadingTutores, setLoadingTutores] = useState(false);
    const [selectedTutorId, setSelectedTutorId] = useState(null);
    const [fechaNueva, setFechaNueva] = useState(() => new Date().toISOString().slice(0,10));
    const [semanaNueva, setSemanaNueva] = useState('');
    const [periodoNuevo, setPeriodoNuevo] = useState('');
    const [creatingLista, setCreatingLista] = useState(false);
    // Semestres relacionados a la actividad (Semestre_Actividad)
    const [semestresDisponibles, setSemestresDisponibles] = useState([]);
    const [selectedSemestreActividadId, setSelectedSemestreActividadId] = useState('');
    // Modal de confirmación para eliminar lista de asistencia
    const [showModalEliminarLista, setShowModalEliminarLista] = useState(false);
    const [listaAEliminar, setListaAEliminar] = useState(null);

    // Control de ventana de edición por lista: mapa de expiraciones (ms)
    const [editableUntilMap, setEditableUntilMap] = useState({}); // { [idLista]: timestampMs }
    // Tick para forzar re-render periódico y actualizar estados dependientes del tiempo
    const [nowTs, setNowTs] = useState(Date.now());



    // --- Cargar Datos Iniciales ---
    useEffect(() => {
        cargarDetalles();
    }, [id]);

    // Tick periódico para actualizar vistas dependientes del tiempo (p. ej. deshabilitar checkboxes cuando expire)
    useEffect(() => {
        const t = setInterval(() => setNowTs(Date.now()), 1000); // cada 1s para temporizador en tiempo real
        return () => clearInterval(t);
    }, []);

    const cargarDetalles = async () => {
        setLoading(true);
        setError(null); // Limpiar error previo
        try {
            const response = await getDetallesActividad(id);
             if (!response.data) throw new Error("No se encontró la actividad."); // Validar respuesta
            setDetalles(response.data);
            // Cargar listas de asistencia para esta actividad
            cargarListas();
        } catch (error) {
            setError(error.message || 'Error al cargar los detalles de la actividad');
        } finally {
            setLoading(false);
        }
    };

    // Maneja la selección de un Semestre_Actividad en el modal y rellena campos
    const handleSelectSemestreActividad = (id) => {
        // id viene como string desde el <select>
        if (!id) {
            setSelectedSemestreActividadId('');
            setSemanaNueva('');
            setPeriodoNuevo('');
            return;
        }
        const idStr = String(id);
        const s = semestresDisponibles.find(x => String(x.idSemestreActividad ?? x.id_semestre_actividad ?? x.id ?? x._idStr) === idStr);
        if (!s) {
            return;
        }
        setSelectedSemestreActividadId(idStr);
        const numeroSemana = s.numeroSemana ?? s.numero_semana ?? s.numero_semestre ?? 0;
        const periodo = s.semestre?.periodo ?? s.periodo ?? '';
        const fechaSem = s.fecha ?? null;
        setSemanaNueva(numeroSemana ? `Semana ${numeroSemana}` : '');
        setPeriodoNuevo(periodo || '');
        if (fechaSem) setFechaNueva(String(fechaSem).slice(0,10));
    };

    const cargarListas = async () => {
        setLoadingListas(true);
        setErrorListas(null);
        try {
            const res = await obtenerListasPorActividad(id);
            setListasAsistencia(res.data || []);
        } catch (err) {
            setErrorListas('Error al cargar listas de asistencia');
        } finally {
            setLoadingListas(false);
        }
    };

    // Cuando se carguen/actualicen las listas, precalcular expiraciones si el backend incluye `createdAt`
    useEffect(() => {
        if (!(listasAsistencia && listasAsistencia.length)) return;
        const map = {};
        listasAsistencia.forEach(l => {
            const idLista = l.idListaAsistencia ?? l.id;
            // aceptar tanto `createdAt` (camel) como `created_at` (snake)
            const createdVal = l.createdAt ?? l.created_at;
            if (createdVal) {
                const createdMs = new Date(createdVal).getTime();
                if (!isNaN(createdMs)) map[idLista] = createdMs + 3600000; // +1 hora
            }
        });
        if (Object.keys(map).length > 0) {
            setEditableUntilMap(prev => ({ ...map, ...prev }));
        }
    }, [listasAsistencia]);

    const abrirModalNuevaLista = async () => {
        setLoadingTutores(true);
        // Fijar la fecha de la nueva lista a la fecha actual del sistema (no editable)
        setFechaNueva(new Date().toISOString().slice(0,10));
        // Cargar semestres relacionados desde los detalles (si están disponibles)
        try {
            // Buscar la lista de semestres en varias propiedades posibles del objeto `detalles` (robusta)
            const possible = detalles;
            let s = [];
            if (possible) {
                s = possible.semestres ?? possible.semestreActividades ?? possible.semestre_actividades ?? possible.semestreActividad ?? possible.semestre_actividad ?? possible.semestresAsignados ?? [];
                // Si la propiedad encontrada no es un array, intentar detectar alguna propiedad que sí lo sea
                if (!Array.isArray(s)) {
                    // buscar la primera propiedad de tipo array dentro de `detalles`
                    const keys = Object.keys(possible || {});
                    for (const k of keys) {
                        if (Array.isArray(possible[k])) { s = possible[k]; break; }
                    }
                }
            }

            // Normalizar semestres y filtrar sólo los activos (activo=1) para mostrar en el <select>
            const normalized = (Array.isArray(s) ? s : []).map(x => {
                // Obtener posibles ids del objeto (semestre_actividad o semestre)
                const idSA = x.idSemestreActividad ?? x.id_semestre_actividad ?? x.id ?? x._id ?? null;
                const idSemestre = x.idSemestre ?? x.id_semestre ?? x.semestre?.idSemestre ?? x.semestre?.id ?? x.semestre?.id_semestre ?? null;
                const _idStr = idSA ? String(idSA) : (idSemestre ? `sem-${String(idSemestre)}` : '');
                return { ...x, _idStr, _idIsSemestreOnly: !idSA && !!idSemestre };
            }).filter(x => !!x._idStr && x._idStr !== 'undefined' && x._idStr !== 'null');

            // Helper robusto para validar si un item está activo
            const isActiveItem = (item) => {
                const v = item.activo ?? item.active ?? item.semestre?.activo ?? item.semestre?.active ?? item.isActive ?? item.enabled ?? null;
                if (v === null || v === undefined) return false;
                if (typeof v === 'string') return v === '1' || v.toLowerCase() === 'true';
                if (typeof v === 'number') return v === 1;
                return !!v;
            };

            const filtered = normalized.filter(isActiveItem);

            setSemestresDisponibles(filtered);

            if (filtered && filtered.length > 0) {
                const first = filtered[0];
                const id = first._idStr ?? (first.idSemestreActividad ?? first.id_semestre_actividad ?? first.id ?? null);
                setSelectedSemestreActividadId(id !== null && id !== undefined ? String(id) : '');
                const numeroSemana = first.numeroSemana ?? first.numero_semana ?? first.numero_semestre ?? 0;
                const periodo = first.semestre?.periodo ?? first.periodo ?? '';
                const fechaSem = first.fecha ?? null;
                setSemanaNueva(numeroSemana ? `Semana ${numeroSemana}` : '');
                setPeriodoNuevo(periodo || '');
                if (fechaSem) setFechaNueva(String(fechaSem).slice(0,10));
            } else {
                setSelectedSemestreActividadId('');
                setSemanaNueva('');
                setPeriodoNuevo('');
            }
        } catch (e) {
            setSemestresDisponibles([]);
            setSelectedSemestreActividadId('');
        }
        try {
            const res = await listMaestrosTutores();
            const tutores = res.data || [];
            // Filtrar tutores que ya están en una lista para esta actividad
            const tutoresEnListas = new Set((listasAsistencia || []).map(l => l.tutorId));
            let disponibles = tutores.filter(t => t.esTutor && !tutoresEnListas.has(t.idMaestro));
            
            // Si el usuario es un tutor, solo mostrar ese tutor
            if (isTutor && tutorId) {
                const tutorIdNum = Number(tutorId);
                disponibles = disponibles.filter(t => t.idMaestro === tutorIdNum);
            }
            
            setTutoresDisponibles(disponibles);
            setSelectedTutorId(disponibles.length > 0 ? disponibles[0].idMaestro : null);
            setShowModalNuevaLista(true);
        } catch (err) {
            setModal({
                show: true,
                title: 'Error',
                message: `No se pudieron cargar los tutores disponibles: ${err.message || 'Error desconocido'}`,
                type: 'error'
            });
        } finally {
            setLoadingTutores(false);
        }
    };

    const handleCrearLista = async () => {
        if (!selectedTutorId) {
            setModal({
                show: true,
                title: 'Error',
                message: 'Seleccione un tutor para crear la lista de asistencia',
                type: 'error'
            });
            return;
        }
        if (!selectedSemestreActividadId) {
            setModal({
                show: true,
                title: 'Error',
                message: 'Seleccione un semestre/periodo (Semestre_Actividad)',
                type: 'error'
            });
            return;
        }
        setCreatingLista(true);
        try {
            // Encontrar objeto seleccionado en semestresDisponibles
            const sel = semestresDisponibles.find(s => String(s.idSemestreActividad ?? s.id_semestre_actividad ?? s.id ?? s._idStr) === String(selectedSemestreActividadId));
            if (!sel) {
                setCreatingLista(false);
                setModal({
                    show: true,
                    title: 'Error',
                    message: 'Semestre seleccionado inválido',
                    type: 'error'
                });
                return;
            }

            // Construir payload conforme al contrato del backend
            const payload = {
                fecha: fechaNueva,
                semestreActividad: null,
                tutor: selectedTutorId ? { idMaestro: Number(selectedTutorId) } : null
            };

            // Caso: la opción contiene idSemestreActividad (PK de la tabla puente)
            const saId = sel.idSemestreActividad ?? sel.id_semestre_actividad ?? null;
            if (saId) {
                payload.semestreActividad = { idSemestreActividad: Number(saId) };
            } else {
                // Intentar construir semestre + actividad
                const idSemestre = sel.semestre?.idSemestre ?? sel.semestre?.id_semestre ?? (sel._idStr && sel._idStr.startsWith('sem-') ? Number(sel._idStr.split('-')[1]) : null);
                // Obtener idActividad desde `detalles` (id de la actividad actual) si no viene en el objeto semestre
                const idActividad = (detalles && (detalles.idActividad ?? detalles.idActividad)) || sel.actividad?.idActividad || sel.actividad?.id_actividad || null;

                if (idSemestre && idActividad) {
                    payload.semestreActividad = {
                        semestre: { idSemestre: Number(idSemestre) },
                        actividad: { idActividad: Number(idActividad) }
                    };
                } else {
                    setCreatingLista(false);
                    setModal({
                        show: true,
                        title: 'Error',
                        message: 'No es posible resolver semestre/actividad para crear la lista',
                        type: 'error'
                    });
                    return;
                }
            }

            const res = await crearListaAsistencia(payload);
            setShowModalNuevaLista(false);

            if (res && res.data) {
                const newId = res.data.idListaAsistencia ?? res.data.id;
                const createdVal = res.data.createdAt ?? res.data.created_at;
                const createdMs = createdVal ? new Date(createdVal).getTime() : NaN;
                const until = !isNaN(createdMs) ? (createdMs + 3600000) : (Date.now() + 3600000);
                if (newId) setEditableUntilMap(prev => ({ ...prev, [newId]: until }));
            }

            await cargarListas();
            setModal({
                show: true,
                title: 'Éxito',
                message: 'Lista de asistencia creada correctamente',
                type: 'success'
            });
        } catch (err) {
            setModal({
                show: true,
                title: 'Error',
                message: `Error al crear la lista de asistencia: ${err.message || 'Error desconocido'}`,
                type: 'error'
            });
        } finally {
            setCreatingLista(false);
        }
    };

    // Abre modal de confirmación para eliminar la lista seleccionada
    const abrirModalEliminarLista = (lista) => {
        if (!lista) return;
        setListaAEliminar(lista);
        setShowModalEliminarLista(true);
        setShowModalEliminarLista(true);
    };

    // Alterna expandir/contraer la vista de detalles (tutorados) para una lista
    const toggleExpandLista = async (idLista) => {
        if (!idLista) return;
        const isExpanded = expandedListas.includes(idLista);
        if (isExpanded) {
            setExpandedListas(prev => prev.filter(x => x !== idLista));
            return;
        }

        // Si aún no se cargaron los detalles para esta lista, pedirlos al backend
        if (!detallesPorLista[idLista]) {
            setLoadingDetallesLista(prev => ({ ...prev, [idLista]: true }));
            try {
                const res = await obtenerDetallesPorLista(idLista);
                setDetallesPorLista(prev => ({ ...prev, [idLista]: res.data || [] }));
            } catch (err) {
                setModal({
                    show: true,
                    title: 'Error',
                    message: `Error al cargar los tutorados de la lista: ${err.message || 'Error desconocido'}`,
                    type: 'error'
                });
            } finally {
                setLoadingDetallesLista(prev => ({ ...prev, [idLista]: false }));
            }
        }

        setExpandedListas(prev => [...prev, idLista]);
    };

    // Maneja el toggle del checkbox de asistencia para un detalle
    const handleToggleAsistencia = async (idLista, detalle) => {
        if (!detalle) return;
        // Verificar ventana de edición (1 hora desde creación)
        if (!isListaEditableById(idLista)) {
            alert('No puede editar esta lista: el periodo de edición (1 hora) expiró.');
            return;
        }
        const nuevoValor = !detalle.asistencia;

        // Actualización optimista en UI
        setDetallesPorLista(prev => {
            const actuales = prev[idLista] || [];
            const reemplazo = actuales.map(d => d.id === detalle.id ? { ...d, asistencia: nuevoValor } : d);
            return { ...prev, [idLista]: reemplazo };
        });

        try {
            // Llamar al endpoint específico PUT /{id}/asistencia para actualizar solo el booleano
            await actualizarAsistencia(detalle.id, nuevoValor);
        } catch (err) {
            console.error('Error al actualizar asistencia', err);
            alert('No se pudo actualizar la asistencia.');
            // Revertir si falla
            setDetallesPorLista(prev => {
                const actuales = prev[idLista] || [];
                const revert = actuales.map(d => d.id === detalle.id ? { ...d, asistencia: detalle.asistencia } : d);
                return { ...prev, [idLista]: revert };
            });
        }
    };

    // Ejecuta la eliminación cuando el usuario confirma en el modal
    const handleConfirmarEliminarLista = async () => {
        if (!listaAEliminar || !listaAEliminar.idListaAsistencia) return;
        try {
            await eliminarListaAsistencia(listaAEliminar.idListaAsistencia);
            setShowModalEliminarLista(false);
            setListaAEliminar(null);
            await cargarListas();
        } catch (err) {
            console.error('Error al eliminar lista:', err);
            setErrorListas('Error al eliminar la lista de asistencia');
        }
    };


    const formatearFecha = (fecha) => {
        if (!fecha) return 'N/A';
        try {
            // Primero, verificar si la fecha es una cadena ISO
            if (typeof fecha === 'string') {
                // Convertir la fecha a objeto Date
                const fechaObj = new Date(fecha);
                if (!isNaN(fechaObj.getTime())) {
                    // Obtener los componentes de la fecha
                    const dia = fechaObj.getDate().toString().padStart(2, '0');
                    const mes = (fechaObj.getMonth() + 1).toString().padStart(2, '0');
                    const año = fechaObj.getFullYear();
                    
                    // Retornar en formato dd/mm/yyyy
                    return `${dia}/${mes}/${año}`;
                }
            }
            
            return 'Fecha inválida';
        } catch (error) {
            console.error('Error al formatear fecha:', error);
            return 'Error en fecha';
        }
    };

    // --- Helpers para ventana de edición (1 hora) ---
    const isListaEditableById = (idLista) => {
        if (!idLista) return false;
        const ts = editableUntilMap[idLista];
        if (ts) return nowTs <= ts;
        const lista = listasAsistencia.find(l => (l.idListaAsistencia ?? l.id) === idLista);
        const createdVal = lista ? (lista.createdAt ?? lista.created_at) : null;
        if (createdVal) {
            const createdMs = new Date(createdVal).getTime();
            if (!isNaN(createdMs)) return nowTs <= (createdMs + 3600000);
        }
        return false;
    };

    const getRemainingMinutes = (idLista) => {
        if (!idLista) return 0;
        const ts = editableUntilMap[idLista] || ((() => {
            const lista = listasAsistencia.find(l => (l.idListaAsistencia ?? l.id) === idLista);
            const createdVal = lista ? (lista.createdAt ?? lista.created_at) : null;
            if (createdVal) return new Date(createdVal).getTime() + 3600000;
            return null;
        })());
        if (!ts) return 0;
        const msLeft = ts - nowTs;
        return msLeft > 0 ? Math.ceil(msLeft / 60000) : 0;
    };

     // --- Funciones de Modales (SIN CAMBIOS LÓGICOS, como solicitaste) ---
     // Manteniendo las funciones originales para abrir/cerrar/manejar cada modal individualmente

    // Evidencias
    const abrirModalAgregarEvidencias = async () => {
        setLoadingEvidencias(true);
        setEvidenciasSeleccionadas([]); // Limpiar selección previa
        try {
            const response = await obtenerEvidenciasNoAsignadas(id);
            const todasLasEvidencias = response.data || []; // Default a array vacío
            const evidenciasActuales = new Set(detalles?.evidencias.map(e => e.idEvidencia) || []); // Safe navigation
            const evidenciasNoAsignadas = todasLasEvidencias.filter(e => !evidenciasActuales.has(e.idEvidencia));
            setEvidenciasDisponibles(evidenciasNoAsignadas);
            setShowModal(true);
        } catch (error) {
            console.error('Error al cargar evidencias:', error);
             alert('❌ Error al cargar evidencias disponibles.');
        } finally {
            setLoadingEvidencias(false);
        }
    };
    const toggleSeleccionEvidencia = (evidenciaId) => { /* ...sin cambios... */ setEvidenciasSeleccionadas(prev => prev.includes(evidenciaId) ? prev.filter(id => id !== evidenciaId) : [...prev, evidenciaId]); };
    const handleAgregarEvidencias = async () => { /* ...sin cambios... */
        if (evidenciasSeleccionadas.length === 0) { alert('⚠️ Seleccione al menos una evidencia.'); return; }
         try { /* ... */ await Promise.all(evidenciasSeleccionadas.map(idEvidencia => agregarEvidenciasActividad({ idActividad: parseInt(id), idEvidencia }))); /* ... */ setShowModal(false); setEvidenciasSeleccionadas([]); await cargarDetalles(); } catch (error) { /* ... */ }
    };
    const handleConfirmarEliminar = async () => { /* ...sin cambios... */
        if (!evidenciaAEliminar || !evidenciaAEliminar.idEvidencia) { /* ... */ return; }
        try { /* ... */ await eliminarEvidenciaActividad(id, evidenciaAEliminar.idEvidencia); /* ... */ setShowModalEliminar(false); setEvidenciaAEliminar(null); await cargarDetalles(); } catch (error) { /* ... */ }
    };
    const abrirModalEliminar = (evidencia) => { /* ...sin cambios... */
        if (!evidencia) { /* ... */ return; } const evidenciaFormateada = { idEvidencia: evidencia.idEvidencia || evidencia.id, descripcion: evidencia.descripcion || evidencia }; /* ... */ setEvidenciaAEliminar(evidenciaFormateada); setShowModalEliminar(true);
    };
    const cerrarModalEliminar = () => { setShowModalEliminar(false); setEvidenciaAEliminar(null); }
    const cerrarModalAgregarEvidencia = () => { setShowModal(false); setEvidenciasSeleccionadas([]); }

    // Materiales
        const abrirModalAgregarMateriales = async () => { /* ... similar a evidencias ... */
            setLoadingMateriales(true); setMaterialesSeleccionados([]); try { /* ... */ const response = await obtenerMaterialesNoAsignados(id); const todos = response.data || []; const actuales = new Set(detalles?.materiales.map(m => m.idMaterial) || []); const noAsignados = todos.filter(m => !actuales.has(m.idMaterial)); setMaterialesDisponibles(noAsignados); setShowModalMaterial(true); } catch (error) { /* ... */ } finally { setLoadingMateriales(false); }
    };
    const toggleSeleccionMaterial = (materialId) => { /* ...sin cambios... */ setMaterialesSeleccionados(prev => prev.includes(materialId) ? prev.filter(id => id !== materialId) : [...prev, materialId]); };
    // Responsables: toggle de selección (faltaba la función, causaba ReferenceError)
    const toggleSeleccionResponsable = (responsableId) => {
        setResponsablesSeleccionados(prev =>
            prev.includes(responsableId) ? prev.filter(id => id !== responsableId) : [...prev, responsableId]
        );
    };
    const handleAgregarMateriales = async () => { /* ... similar a evidencias ... */
        if (materialesSeleccionados.length === 0) { alert('⚠️ Seleccione al menos un material.'); return; }
        try { /* ... */ await Promise.all(materialesSeleccionados.map(idMaterial => agregarMaterialActividad({ idActividad: parseInt(id), idMaterial }))); /* ... */ setShowModalMaterial(false); setMaterialesSeleccionados([]); await cargarDetalles(); } catch (error) { /* ... */ }
    };
        const handleConfirmarEliminarMaterial = async () => { /* ... similar a evidencias ... */
            if (!materialAEliminar || !materialAEliminar.idMaterial) { /* ... */ return; }
            try { await eliminarMaterialActividad(id, materialAEliminar.idMaterial); setShowModalEliminarMaterial(false); setMaterialAEliminar(null); await cargarDetalles(); } catch (error) { /* ... */ }
        };
    const abrirModalEliminarMaterial = (material) => { /* ... similar a evidencias ... */
        if (!material) { /* ... */ return; }
        const materialFormateado = { idMaterial: material.idMaterial, descripcion: material.descripcion };
        setMaterialAEliminar(materialFormateado);
        setShowModalEliminarMaterial(true);
    };

    const handleAgregarResponsables = async () => { /* ... similar a evidencias ... */
        if (responsablesSeleccionados.length === 0) { alert('⚠️ Seleccione al menos un responsable.'); return; }
         try { /* ... */ await Promise.all(responsablesSeleccionados.map(idResponsable => agregarResponsableActividad({ idActividad: parseInt(id), idResponsable }))); /* ... */ setShowModalResponsable(false); setResponsablesSeleccionados([]); await cargarDetalles(); } catch (error) { /* ... */ }
    };

    const abrirModalAgregarResponsables = async () => {
        setLoadingResponsables(true);
        setResponsablesSeleccionados([]);
        try {
            const response = await obtenerResponsablesNoAsignados(id);
            const todos = response.data || [];
            const actuales = new Set(detalles?.responsables.map(r => r.idResponsable) || []);
            const noAsignados = todos.filter(r => !actuales.has(r.idResponsable));
            setResponsablesDisponibles(noAsignados);
            setShowModalResponsable(true);
        } catch (error) {
            console.error('Error al cargar responsables:', error);
            alert('❌ Error al cargar responsables disponibles.');
        } finally {
            setLoadingResponsables(false);
        }
    };
    const handleConfirmarEliminarResponsable = async () => { /* ... similar a evidencias ... */
         if (!responsableAEliminar || !responsableAEliminar.idResponsable) { /* ... */ return; }
         try { await eliminarResponsableActividad(id, responsableAEliminar.idResponsable); setShowModalEliminarResponsable(false); setResponsableAEliminar(null); await cargarDetalles(); } catch (error) { /* ... */ }
    };
    const abrirModalEliminarResponsable = (responsable) => {
        if (!responsable) return;
        const responsableFormateado = { idResponsable: responsable.idResponsable, nombreResponsable: responsable.nombreResponsable };
        setResponsableAEliminar(responsableFormateado);
        setShowModalEliminarResponsable(true);
    };
    const cerrarModalEliminarResponsable = () => { setShowModalEliminarResponsable(false); setResponsableAEliminar(null); };
    const cerrarModalAgregarResponsable = () => { setShowModalResponsable(false); setResponsablesSeleccionados([]); };



    // --- Lógica de Renderizado ---
    if (loading) {
        return (
            <div className="details-view-container">
                <div className="loading-state-fullpage"><i className="bi bi-arrow-clockwise"></i><p>Cargando detalles...</p></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="details-view-container">
                 <div className="details-header">
                    <h1 className="details-title"><i className="bi bi-exclamation-octagon-fill text-danger"></i> Error</h1>
                    <button type="button" className="btn-back-to-list" onClick={() => navigate('/actividades')}>
                        <i className="bi bi-arrow-left-circle-fill"></i> Volver a Lista
                    </button>
                 </div>
                 <div className="error-state-fullpage" style={{minHeight: 'auto', background: 'var(--light-red)', border: '1px solid var(--red)', borderRadius: '15px'}}>
                    <i className="bi bi-wifi-off" style={{color: 'var(--red)'}}></i>
                    <p style={{color: 'var(--red)', fontWeight: 'bold'}}>{error}</p>
                    <p>No se pudieron cargar los datos.</p>
                </div>
            </div>
        );
    }

    if (!detalles) {
         return (
            <div className="details-view-container">
                 <div className="details-header">
                     <h1 className="details-title"><i className="bi bi-question-circle-fill text-warning"></i> Actividad no Encontrada</h1>
                     <button type="button" className="btn-back-to-list" onClick={() => navigate('/actividades')}>
                        <i className="bi bi-arrow-left-circle-fill"></i> Volver a Lista
                    </button>
                 </div>
                <div className="notfound-state-fullpage" style={{minHeight: 'auto', background: 'var(--light-yellow)', border: '1px solid var(--yellow)', borderRadius: '15px'}}>
                     <i className="bi bi-search" style={{color: 'var(--orange)'}}></i>
                     <p style={{color: 'var(--dark)', fontWeight: 'bold'}}>No se encontró la actividad.</p>
                </div>
            </div>
        );
    }

    // --- Renderizado Principal ---
    return (
        <>
        {/* Contenedor principal con estilos */}
        <div className="details-view-container">
             {/* Encabezado */}
             <div className="details-header">
                 <h1 className="details-title">
                    <i className="bi bi-calendar-check-fill"></i>
                    Detalles de la Actividad
                 </h1>
                 <button type="button" className="btn-back-to-list" onClick={() => navigate('/actividades')}>
                    <i className="bi bi-arrow-left-circle-fill"></i> Volver a Lista
                 </button>
             </div>

            {/* Tarjeta Principal */}
            <div className="details-card-container">
                {/* Encabezado de la Tarjeta */}
                <div className="details-card-header">
                     <h2><i className="bi bi-activity"></i> {detalles.nombreActividad}</h2> 
                </div>
                {/* Cuerpo de la Tarjeta */}
                <div className="details-card-body">

                    {/* Información General */}
                    <div className="info-grid">
                        {/* Mostrar información por semestre en tarjetas compactas */}
                        <div className="info-item" style={{gridColumn: '1 / -1'}}>
                            <i className="bi bi-calendar-week"></i>
                            <div>
                                <strong>Semestre(s) asignado(s):</strong>
                                <div className="semestre-cards" style={{ marginTop: '10px' }}>
                                    {detalles.semestres && detalles.semestres.length > 0 ? (
                                        detalles.semestres.map(s => {
                                            const key = s.idSemestreActividad ?? s.idSemestre ?? s.id ?? s.periodo ?? Math.random();
                                            const periodo = s.periodo || s.semestre?.periodo || s.periodoSemestre || 'Periodo';
                                            const numeroSemana = (s.numeroSemana ?? s.numero_semana ?? s.numero_semestre ?? s.numeroSemanaAsign) || detalles.numeroSemana || '-';
                                            const fechaVal = s.fecha ?? s.fechaInicio ?? s.semestre?.fechaInicio ?? detalles.fecha;
                                            const fechaFormateada = fechaVal ? formatearFecha(fechaVal) : '-';

                                            // Determinar si la fecha es pasada o futura (comparando solo por fecha, sin hora)
                                            const fechaObj = fechaVal ? new Date(fechaVal) : null;
                                            const today = new Date();
                                            const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
                                            const startOfFecha = fechaObj ? new Date(fechaObj.getFullYear(), fechaObj.getMonth(), fechaObj.getDate()).getTime() : null;
                                            const isPast = startOfFecha !== null ? (startOfFecha < startOfToday) : false;
                                            const isFuture = startOfFecha !== null ? (startOfFecha > startOfToday) : false;

                                            const cardClass = `semestre-card ${isPast ? 'past' : isFuture ? 'future' : ''}`;

                                            return (
                                                <div className={cardClass} key={key} title={`Periodo: ${periodo}`}>
                                                    <div className="semestre-card-header">
                                                        <div className="semestre-period"><i className="bi bi-calendar-event" aria-hidden></i> {periodo}</div>
                                                        <div className="semestre-badge"><i className="bi bi-clock" aria-hidden></i> Semana {numeroSemana}</div>
                                                    </div>
                                                    <div className="semestre-card-body">
                                                        <div className="semestre-date"><i className="bi bi-calendar2-date" aria-hidden></i> {fechaFormateada}</div>
                                                    </div>
                                                </div>
                                            );
                                        })
                                    ) : (
                                        <div className="semestre-card semestre-card--single">
                                            <div className="semestre-card-header">
                                                <div className="semestre-period">Actividad</div>
                                                <div className="semestre-badge">Semana {detalles.numeroSemana}</div>
                                            </div>
                                            <div className="semestre-card-body">
                                                <div className="semestre-date">{detalles.fecha ? formatearFecha(detalles.fecha) : 'N/A'}</div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="info-item" style={{gridColumn: '1 / -1'}}>
                            <i className="bi bi-text-paragraph"></i>
                            <div><strong>Descripción:</strong> <span>{detalles.descripcionActividad || <span className="text-muted">No disponible</span>}</span></div>
                        </div>
                        <button
                            className="form-btn form-btn-primary" // Naranja para editar
                            onClick={() => navigate(`/actividades/formulario/editar/${id}`)}
                        >
                            <i className="bi bi-pencil-fill"></i> Editar
                        </button>
                    </div>

                    {/* Materiales */}
                    <div className="mb-4">
                        <hr style={{ margin: '30px 0' }} />
                        <div className="section-header">
                            <h3 className="section-title"><i className="bi bi-box-seam"></i> Materiales</h3>
                            <button className="details-action-btn btn-add" onClick={abrirModalAgregarMateriales}>
                                <i className="bi bi-plus-lg"></i> Agregar
                            </button>
                        </div>
                        {detalles.materiales?.length > 0 ? (
                            <div className="table-responsive">
                                <table className="data-table">
                                    <thead><tr><th><i className="bi bi-hash"></i> ID</th><th><i className="bi bi-card-text"></i> Descripción</th><th style={{ textAlign: 'center' }}><i className="bi bi-trash3"></i> Eliminar</th></tr></thead>
                                    <tbody>
                                        {detalles.materiales.map(item => (
                                            <tr key={item.idMaterial}>
                                                <td data-label="ID:" className='id-cell'>{item.idMaterial}</td>
                                                <td data-label="Descripción:">{item.descripcion}</td>
                                                <td data-label="Eliminar:"><div className="action-buttons-details"><button className="action-btn-details btn-details-delete" onClick={() => abrirModalEliminarMaterial(item)} title="Eliminar Material"><i className="bi bi-trash3-fill"></i></button></div></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (<div className="empty-state"><i className="bi bi-box"></i><p>No hay materiales asignados.</p></div>)}
                    </div>

                     {/* Responsables */}
                     <div className="mb-4">
                        <hr style={{ margin: '30px 0' }} />
                        <div className="section-header">
                            <h3 className="section-title"><i className="bi bi-person-check-fill"></i> Responsables</h3>
                            <button className="details-action-btn btn-add" onClick={abrirModalAgregarResponsables}>
                                <i className="bi bi-plus-lg"></i> Agregar
                            </button>
                        </div>
                        {detalles.responsables?.length > 0 ? (
                            <div className="table-responsive">
                                <table className="data-table">
                                    <thead><tr><th><i className="bi bi-hash"></i> ID</th><th><i className="bi bi-person-fill"></i> Nombre</th><th><i className="bi bi-briefcase-fill"></i> Cargo</th><th style={{ textAlign: 'center' }}><i className="bi bi-trash3"></i> Eliminar</th></tr></thead>
                                    <tbody>
                                        {detalles.responsables.map(item => (
                                            <tr key={item.idResponsable}>
                                                <td data-label="ID:" className='id-cell'>{item.idResponsable}</td>
                                                <td data-label="Nombre:">{item.nombreResponsable}</td>
                                                <td data-label="Cargo:">{item.nombreCargo} <small className='text-muted d-block'>{item.descripcionCargo || 'Sin descripción'}</small></td>
                                                <td data-label="Eliminar:"><div className="action-buttons-details"><button className="action-btn-details btn-details-delete" onClick={() => abrirModalEliminarResponsable(item)} title="Eliminar Responsable"><i className="bi bi-trash3-fill"></i></button></div></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (<div className="empty-state"><i className="bi bi-person-slash"></i><p>No hay responsables asignados.</p></div>)}
                    </div>

                    {/* Evidencias */}
                     <div className="mb-4">
                        <hr style={{ margin: '30px 0' }} />
                        <div className="section-header">
                            <h3 className="section-title"><i className="bi bi-file-earmark-check-fill"></i> Evidencias</h3>
                            <button className="details-action-btn btn-add" onClick={abrirModalAgregarEvidencias}>
                                <i className="bi bi-plus-lg"></i> Agregar
                            </button>
                        </div>
                        {detalles.evidencias?.length > 0 ? (
                           <div className="table-responsive">
                                <table className="data-table">
                                    <thead><tr><th><i className="bi bi-hash"></i> ID</th><th><i className="bi bi-card-text"></i> Descripción</th><th style={{ textAlign: 'center' }}><i className="bi bi-trash3"></i> Eliminar</th></tr></thead>
                                    <tbody>
                                        {detalles.evidencias.map(item => (
                                            <tr key={item.idEvidencia}>
                                                <td data-label="ID:" className='id-cell'>{item.idEvidencia}</td>
                                                <td data-label="Descripción:">{item.descripcion}</td>
                                                <td data-label="Eliminar:"><div className="action-buttons-details"><button className="action-btn-details btn-details-delete" onClick={() => abrirModalEliminar(item)} title="Eliminar Evidencia"><i className="bi bi-trash3-fill"></i></button></div></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (<div className="empty-state"><i className="bi bi-file-earmark-slash"></i><p>No hay evidencias asignadas.</p></div>)}
                    </div>

                    {/* Listas de Asistencia */}
                    <div className="mb-4">
                        <hr style={{ margin: '30px 0' }} />
                        <div className="section-header">
                            <h3 className="section-title"><i className="bi bi-journal-text"></i> Listas de Asistencia</h3>
                            <div className="d-flex" style={{gap: '8px'}}>
                                <button className="details-action-btn btn-add" onClick={cargarListas}>
                                    <i className="bi bi-arrow-repeat"></i> Refrescar
                                </button>
                                <button className="details-action-btn btn-add" onClick={abrirModalNuevaLista}>
                                    <i className="bi bi-plus-lg"></i> Nueva Lista
                                </button>
                            </div>
                        </div>
                        {loadingListas ? (
                            <div className="text-center"><div className="spinner-border" role="status"><span className="visually-hidden">Cargando...</span></div></div>
                        ) : errorListas ? (
                            <div className="empty-state"><i className="bi bi-exclamation-circle"></i><p>{errorListas}</p></div>
                        ) : listasAsistencia?.length > 0 ? (
                            <div className="table-responsive">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th><i className="bi bi-hash"></i> ID</th>
                                            <th><i className="bi bi-calendar-event"></i> Fecha</th>
                                            <th><i className="bi bi-calendar-week"></i> Semana</th>
                                            <th><i className="bi bi-clock"></i> Periodo</th>
                                            <th><i className="bi bi-person"></i> Tutor</th>
                                            <th><i className="bi bi-list"></i> Detalle</th>
                                            <th style={{ textAlign: 'center' }}><i className="bi bi-trash3"></i> Eliminar</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {listasAsistencia.map(item => (
                                            <React.Fragment key={item.idListaAsistencia}>
                                                <tr>
                                                    <td data-label="ID:" className='id-cell'>{item.idListaAsistencia}</td>
                                                    <td data-label="Fecha:">
                                                        <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                                                            <span>{formatearFecha(item.fecha)}</span>
                                                            {isListaEditableById(item.idListaAsistencia) ? (
                                                                <span className="editable-badge" title={`Editable - ${getRemainingMinutes(item.idListaAsistencia)} min restantes`}>
                                                                    Editable — {getRemainingMinutes(item.idListaAsistencia) > 0 ? `${getRemainingMinutes(item.idListaAsistencia)} min` : '<1 min'}
                                                                </span>
                                                            ) : (
                                                                <span className="expired-badge" title="Período de edición (1 hora) expirado">Expirada</span>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td data-label="Semana:">{item.semana}</td>
                                                    <td data-label="Periodo:">{item.periodo}</td>
                                                    <td data-label="Tutor:">{item.nombreTutor || 'Sin tutor'}</td>
                                                    <td data-label="Detalle:"><div className="action-buttons-details"><button className="action-btn-details btn-details-view" onClick={() => toggleExpandLista(item.idListaAsistencia)} title="Ver Tutorados"><i className={`bi ${expandedListas.includes(item.idListaAsistencia) ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i></button></div></td>

                                                    <td data-label="PDF:">
                                                        <div className="action-buttons-details">
                                                            <button
                                                                className="action-btn-details btn-details-pdf"
                                                                onClick={async () => {
                                                                    try {
                                                                        const response = await descargarPdfDesdeTemplate(item.idListaAsistencia);
                                                                        const blob = new Blob([response.data], { type: 'application/pdf' });
                                                                        const url = window.URL.createObjectURL(blob);
                                                                        const link = document.createElement('a');
                                                                        link.href = url;
                                                                        link.setAttribute('download', `Lista_${item.idListaAsistencia}.pdf`);
                                                                        document.body.appendChild(link);
                                                                        link.click();
                                                                        link.remove();
                                                                    } catch (err) {
                                                                        console.error('Error al descargar PDF desde plantilla', err);
                                                                        alert('No se pudo descargar el PDF.');
                                                                    }
                                                                }}
                                                                title="Descargar PDF"
                                                            >
                                                                <i className="bi bi-file-earmark-pdf-fill" style={{ color: '#d9534f' }}></i>
                                                            </button>
                                                        </div>
                                                    </td>


                                                    {/** PDF Download Button Desabilitado*/}
                                                    {/*

                                                    <td data-label="PDF:"><div className="action-buttons-details"><button className="action-btn-details btn-details-pdf" onClick={async () => {
                                                        try {
                                                            // Asegurarse de tener los detalles cargados
                                                            let detalles = detallesPorLista[item.idListaAsistencia];
                                                            if (!detalles) {
                                                                const res = await obtenerDetallesPorLista(item.idListaAsistencia);
                                                                detalles = res.data || [];
                                                                setDetallesPorLista(prev => ({ ...prev, [item.idListaAsistencia]: detalles }));
                                                            }
                                                            // Generar PDF (actividad details opcional)
                                                            generarPdfLista(item, detalles, detalles ? detalles.actividad : detalles);
                                                        } catch (err) {
                                                            console.error('Error al generar PDF', err);
                                                            alert('No se pudo generar el PDF.');
                                                        }
                                                    }} title="Descargar PDF"><i className="bi bi-file-earmark-pdf-fill" style={{color:'#d9534f'}}></i></button></div></td>
                                                    */}
                                                    <td data-label="Eliminar:"><div className="action-buttons-details"><button className="action-btn-details btn-details-delete" onClick={() => abrirModalEliminarLista(item)} title="Eliminar Lista"><i className="bi bi-trash3-fill"></i></button></div></td>
                                                </tr>
                                                    {expandedListas.includes(item.idListaAsistencia) && (
                                                    <tr key={`detalles-${item.idListaAsistencia}`} className="expanded-row">
                                                        <td colSpan={8} style={{ padding: '12px 24px' }}>
                                                            {loadingDetallesLista[item.idListaAsistencia] ? (
                                                                <div className="text-center"><div className="spinner-border" role="status"><span className="visually-hidden">Cargando...</span></div></div>
                                                            ) : (
                                                                <div className="table-responsive">
                                                                    <table className="data-table subtable">
                                                                        <thead>
                                                                            <tr>
                                                                                <th>#</th>
                                                                                <th>Número Control</th>
                                                                                <th>Nombre</th>
                                                                                <th style={{ textAlign: 'center' }}>Asistencia</th>
                                                                            </tr>
                                                                        </thead>
                                                                        <tbody>
                                                                            {(detallesPorLista[item.idListaAsistencia] || []).map((d, idx) => (
                                                                                <tr key={`detalle-${d.id}`}>
                                                                                    <td data-label="#">{idx + 1}</td>
                                                                                    <td data-label="Número Control">{d.numControlTutorado}</td>
                                                                                    <td data-label="Nombre">{d.nombreTutorado}</td>
                                                                                    <td data-label="Asistencia" style={{ textAlign: 'center' }}>
                                                                                        <input
                                                                                            type="checkbox"
                                                                                            checked={!!d.asistencia}
                                                                                            onChange={() => handleToggleAsistencia(item.idListaAsistencia, d)}
                                                                                            disabled={!isListaEditableById(item.idListaAsistencia)}
                                                                                            title={isListaEditableById(item.idListaAsistencia) ? `Editable - ${getRemainingMinutes(item.idListaAsistencia)} min restantes` : 'Período de edición (1 hora) expirado'}
                                                                                        />
                                                                                    </td>
                                                                                </tr>
                                                                            ))}
                                                                        </tbody>
                                                                    </table>
                                                                </div>
                                                            )}
                                                        </td>
                                                    </tr>
                                                )}
                                            </React.Fragment>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="empty-state"><i className="bi bi-journal"></i><p>No hay listas de asistencia para esta actividad.</p></div>
                        )}
                    </div>

                    {/* Modal - Crear nueva lista de asistencia */}
                    {showModalNuevaLista && (
                        <ModalPortal open={showModalNuevaLista} onClose={() => setShowModalNuevaLista(false)}>
                            <div className="modal-dialog modal-md">
                                <div className="modal-content">
                                    <div className="modal-header">
                                        <h5 className="modal-title">Crear Lista de Asistencia</h5>
                                        <button type="button" className="btn-close" onClick={() => setShowModalNuevaLista(false)}></button>
                                    </div>
                                    <div className="modal-body">
                                        {loadingTutores ? (
                                            <div className="text-center"><div className="spinner-border" role="status"></div></div>
                                        ) : (
                                            <div className="row g-3">
                                                <div className="col-12">
                                                    <label className="form-label">Tutor</label>
                                                    <select className="form-select" value={selectedTutorId || ''} onChange={e => setSelectedTutorId(parseInt(e.target.value))}>
                                                        <option value="">-- Seleccione tutor --</option>
                                                        {tutoresDisponibles.map(t => (
                                                            <option key={t.idMaestro} value={t.idMaestro}>{t.nombre} ({t.claveMaestro})</option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="col-12">
                                                    <label className="form-label">Semestre / Periodo (Semestre_Actividad)</label>
                                                    <select className="form-select" value={selectedSemestreActividadId ?? ''} onChange={e => {
                                                        const val = e.target.value;
                                                        setSelectedSemestreActividadId(val);
                                                        handleSelectSemestreActividad(val);
                                                    }}>
                                                        <option value="">-- Seleccione semestre --</option>
                                                        {semestresDisponibles.map(s => {
                                                            const id = s._idStr ?? String(s.idSemestreActividad ?? s.id_semestre_actividad ?? s.id ?? '');
                                                            const periodo = s.semestre?.periodo ?? s.periodo ?? 'Periodo';
                                                            // Buscar numeroSemana en varias ubicaciones posibles
                                                            let numeroSemanaRaw = s.numeroSemana ?? s.numero_semana ?? s.numero_semestre ?? s.semestre?.numeroSemana ?? s.semestre?.numero_semana ?? s.semestreActividad?.numeroSemana ?? s.semestre_actividad?.numero_semana ?? detalles?.numeroSemana ?? '-';
                                                            // Normalizar a string y quitar prefijo 'Semana' si ya viene incluido
                                                            let numeroSemana = numeroSemanaRaw !== null && numeroSemanaRaw !== undefined ? String(numeroSemanaRaw) : '-';
                                                            numeroSemana = numeroSemana.trim();
                                                            if (/^\s*Semana\b/i.test(numeroSemana)) {
                                                                numeroSemana = numeroSemana.replace(/^\s*Semana\b[:\s-]*/i, '').trim();
                                                            }
                                                            if (!numeroSemana) numeroSemana = '-';
                                                            return (
                                                                <option key={id} value={id}>{`${periodo} — Semana ${numeroSemana}`}</option>
                                                            );
                                                        })}
                                                    </select>
                                                    {semestresDisponibles.length === 0 && (
                                                        <div className="form-text text-muted" style={{ marginTop: '6px' }}>
                                                            No hay semestres/periodos asignados para esta actividad. Verifique la configuración de la actividad o el endpoint `getDetallesActividad`.
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="col-6">
                                                    <label className="form-label">Fecha</label>
                                                    <input type="date" className="form-control" value={fechaNueva} disabled readOnly title="La fecha se establece automáticamente al crear la lista" />
                                                </div>
                                                <div className="col-6">
                                                    <label className="form-label">Semana</label>
                                                    <input type="text" className="form-control" value={semanaNueva} readOnly disabled placeholder="Semana X" />
                                                </div>
                                                <div className="col-12">
                                                    <label className="form-label">Periodo</label>
                                                    <input type="text" className="form-control" value={periodoNuevo} readOnly disabled placeholder="Periodo (desde Semestre)" />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="modal-footer">
                                        <button type="button" className="btn btn-secondary" onClick={() => setShowModalNuevaLista(false)}>Cancelar</button>
                                        <button type="button" className="btn btn-primary" onClick={handleCrearLista} disabled={creatingLista || !selectedTutorId || !selectedSemestreActividadId}>{creatingLista ? 'Creando...' : 'Crear Lista'}</button>
                                    </div>
                                </div>
                            </div>
                        </ModalPortal>
                    )}




                    {/* Botones de acción al final */}
                    <div className="details-footer-actions">
                        <button
                            className="form-btn form-btn-secondary"
                            onClick={() => navigate('/actividades')}
                        >
                            <i className="bi bi-arrow-left-circle"></i> Volver a Lista
                        </button>
                        {/* 
                        <button
                            className="form-btn form-btn-primary" // Naranja para editar
                            onClick={() => navigate(`/actividades/formulario/editar/${id}`)}
                        >
                            <i className="bi bi-pencil-fill"></i> Editar Actividad
                        </button>
                        */}
                    </div>
                </div> {/* Fin card-body */}
            </div> {/* Fin details-card-container */}

            {/* --- MODALES (ESTRUCTURA SIN CAMBIOS, USARÁN ESTILOS DE DetallesActividad.css) --- */}

           {/* Modal para eliminar material */}
            {/* Modal para eliminar lista de asistencia */}
            {showModalEliminarLista && (
                <ModalPortal open={showModalEliminarLista} onClose={() => { setShowModalEliminarLista(false); setListaAEliminar(null); }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirmar Eliminación</h5>
                                <button type="button" className="btn-close" onClick={() => { setShowModalEliminarLista(false); setListaAEliminar(null); }}></button>
                            </div>
                            <div className="modal-body">
                                <p>¿Está seguro que desea eliminar esta lista de asistencia?</p>
                                <p className="text-muted">
                                    {listaAEliminar ? `${formatearFecha(listaAEliminar.fecha)} - ${listaAEliminar.nombreTutor || 'Sin tutor'}` : 'Lista seleccionada'}
                                </p>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => { setShowModalEliminarLista(false); setListaAEliminar(null); }}>Cancelar</button>
                                <button type="button" className="btn btn-danger" onClick={handleConfirmarEliminarLista}>Eliminar</button>
                            </div>
                        </div>
                    </div>
                </ModalPortal>
            )}
           {showModalEliminarMaterial && (
                <ModalPortal open={showModalEliminarMaterial} onClose={() => setShowModalEliminarMaterial(false)}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirmar Eliminación</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModalEliminarMaterial(false)}></button>
                            </div>
                            <div className="modal-body">
                                <p>¿Está seguro que desea eliminar este material de la actividad?</p>
                                <p className="text-muted">
                                    {materialAEliminar?.descripcion || 'Material seleccionado'}
                                </p>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModalEliminarMaterial(false)}>Cancelar</button>
                                <button type="button" className="btn btn-danger" onClick={handleConfirmarEliminarMaterial}>Eliminar</button>
                            </div>
                        </div>
                    </div>
                </ModalPortal>
            )}


            {/* Modal para agregar materiales */}
            {showModalMaterial && (
                <ModalPortal open={showModalMaterial} onClose={() => setShowModalMaterial(false)}>
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Agregar Materiales</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModalMaterial(false)}></button>
                            </div>
                            <div className="modal-body">
                                {loadingMateriales ? (
                                    <div className="text-center">
                                        <div className="spinner-border" role="status">
                                            <span className="visually-hidden">Cargando...</span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="row">
                                        {materialesDisponibles.length === 0 ? (
                                            <div className="col-12 text-center">
                                                <p className="text-muted">No hay materiales disponibles para agregar</p>
                                            </div>
                                        ) : (
                                            materialesDisponibles.map(material => (
                                                <div key={material.idMaterial} className="col-md-6 mb-3">
                                                    <div className={`card ${materialesSeleccionados.includes(material.idMaterial) ? 'border-primary' : ''}`}>
                                                        <div className="card-body">
                                                            <div className="form-check">
                                                                <input type="checkbox" className="form-check-input" id={`material-${material.idMaterial}`} checked={materialesSeleccionados.includes(material.idMaterial)} onChange={() => toggleSeleccionMaterial(material.idMaterial)} />
                                                                <label className="form-check-label" htmlFor={`material-${material.idMaterial}`}>{material.descripcion}</label>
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
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModalMaterial(false)}>Cancelar</button>
                                <button type="button" className="btn btn-primary" onClick={handleAgregarMateriales} disabled={materialesSeleccionados.length === 0}>Agregar Seleccionados</button>
                            </div>
                        </div>
                    </div>
                </ModalPortal>
            )}



            {/* Modal de confirmación para eliminar evidencia */}
            {showModalEliminar && (
                <ModalPortal open={showModalEliminar} onClose={() => setShowModalEliminar(false)}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirmar Eliminación</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModalEliminar(false)}></button>
                            </div>
                            <div className="modal-body">
                                <p>¿Está seguro que desea eliminar esta evidencia de la actividad?</p>
                                <p className="text-muted">
                                    {evidenciaAEliminar?.descripcion || 'Evidencia seleccionada'}
                                </p>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModalEliminar(false)}>Cancelar</button>
                                <button type="button" className="btn btn-danger" onClick={handleConfirmarEliminar}>Eliminar</button>
                            </div>
                        </div>
                    </div>
                </ModalPortal>
            )}



            {/* Modal para agregar evidencias */}
            {showModal && (
                <ModalPortal open={showModal} onClose={() => setShowModal(false)}>
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Agregar Evidencias</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                {loadingEvidencias ? (
                                    <div className="text-center"><div className="spinner-border" role="status"><span className="visually-hidden">Cargando...</span></div></div>
                                ) : (
                                    <div className="row">
                                        {evidenciasDisponibles.length === 0 ? (
                                            <div className="col-12 text-center"><p className="text-muted">No hay evidencias disponibles para agregar</p></div>
                                        ) : (
                                            evidenciasDisponibles.map(evidencia => (
                                                <div key={evidencia.idEvidencia} className="col-md-6 mb-3">
                                                    <div className={`card ${evidenciasSeleccionadas.includes(evidencia.idEvidencia) ? 'border-primary' : ''}`}>
                                                        <div className="card-body">
                                                            <div className="form-check">
                                                                <input type="checkbox" className="form-check-input" id={`evidencia-${evidencia.idEvidencia}`} checked={evidenciasSeleccionadas.includes(evidencia.idEvidencia)} onChange={() => toggleSeleccionEvidencia(evidencia.idEvidencia)} />
                                                                <label className="form-check-label" htmlFor={`evidencia-${evidencia.idEvidencia}`}>{evidencia.descripcion}</label>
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
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
                                <button type="button" className="btn btn-primary" onClick={handleAgregarEvidencias} disabled={evidenciasSeleccionadas.length === 0}>Agregar Seleccionadas</button>
                            </div>
                        </div>
                    </div>
                </ModalPortal>
            )}




            {/* Modal para eliminar responsable */}
            {showModalEliminarResponsable && (
                <ModalPortal open={showModalEliminarResponsable} onClose={() => setShowModalEliminarResponsable(false)}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirmar Eliminación</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModalEliminarResponsable(false)}></button>
                            </div>
                            <div className="modal-body">
                                <p>¿Está seguro que desea eliminar este responsable de la actividad?</p>
                                <p className="text-muted">{responsableAEliminar?.nombreResponsable || 'Responsable seleccionado'}</p>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModalEliminarResponsable(false)}>Cancelar</button>
                                <button type="button" className="btn btn-danger" onClick={handleConfirmarEliminarResponsable}>Eliminar</button>
                            </div>
                        </div>
                    </div>
                </ModalPortal>
            )}

            {/* Modal para agregar responsables */}
            {showModalResponsable && (
                <ModalPortal open={showModalResponsable} onClose={() => setShowModalResponsable(false)}>
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Agregar Responsables</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModalResponsable(false)}></button>
                            </div>
                            <div className="modal-body">
                                {loadingResponsables ? (
                                    <div className="text-center"><div className="spinner-border" role="status"><span className="visually-hidden">Cargando...</span></div></div>
                                ) : (
                                    <div className="row">
                                        {responsablesDisponibles.length === 0 ? (
                                            <div className="col-12 text-center"><p className="text-muted">No hay responsables disponibles para agregar</p></div>
                                        ) : (
                                            responsablesDisponibles.map(responsable => (
                                                <div key={responsable.idResponsable} className="col-md-6 mb-3">
                                                    <div className={`card ${responsablesSeleccionados.includes(responsable.idResponsable) ? 'border-primary' : ''}`}>
                                                        <div className="card-body">
                                                            <div className="form-check">
                                                                <input type="checkbox" className="form-check-input" id={`responsable-${responsable.idResponsable}`} checked={responsablesSeleccionados.includes(responsable.idResponsable)} onChange={() => toggleSeleccionResponsable(responsable.idResponsable)} />
                                                                <label className="form-check-label" htmlFor={`responsable-${responsable.idResponsable}`}>
                                                                    <div><strong>{responsable.nombreResponsable}</strong><br /><small>Cargo: {responsable.nombreCargo}</small></div>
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
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModalResponsable(false)}>Cancelar</button>
                                <button type="button" className="btn btn-primary" onClick={handleAgregarResponsables} disabled={responsablesSeleccionados.length === 0}>Agregar Seleccionados</button>
                            </div>
                        </div>
                    </div>
                </ModalPortal>
            )}




        </div> // Fin details-view-container

        <Modal
            show={modal.show}
            onClose={() => setModal({ ...modal, show: false })}
            title={modal.title}
            message={modal.message}
            type={modal.type}
        />
        </>
    );
};

export default DetallesActividadComponent;

