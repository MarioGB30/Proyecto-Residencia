import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { obtenerTutoradosPorTutor, eliminarTutorado } from '../../services/TutoriaService';
import { obtenerMaestroPorId } from '../../services/MaestroService';

// Helper para mapear estado a clase CSS de badge (visibilidad a todo el módulo)
const estadoClass = (estado) => {
    if (!estado) return 'badge-estado--unknown';
    const e = String(estado).trim().toUpperCase();
    if (e === 'PENDIENTE') return 'badge-estado--pendiente';
    if (e === 'LIBERADO') return 'badge-estado--liberado';
    if (e === 'NO LIBERADO' || e === 'NO_LIBERADO' || e === 'NO-LIBERADO') return 'badge-estado--no-liberado';
    return 'badge-estado--unknown';
};

// Componente dual:
// - Si se usa en la ruta `/tutorias/tutor/:id/tutorados` (no se pasan props), actúa como página.
// - Si se le pasan props `{ tutorId, tutorName, onClose, onUpdated }`, actúa como modal embebido.
export default function ListTutoradosTutor(props) {
    const { tutorId: propTutorId, tutorName: propTutorName, onClose, onUpdated } = props || {};
    const params = useParams();
    // Soportar dos nombres de parámetro en las rutas: `id` (antes) y `tutorId` (como está en App.jsx)
    const rawId = params?.id ?? params?.tutorId ?? null;
    const idFromParams = rawId ? parseInt(rawId, 10) : null;
    const tutorId = propTutorId || idFromParams;
    const navigate = useNavigate();

    const [tutorados, setTutorados] = useState([]);
    const [loading, setLoading] = useState(false);
    const [tutorName, setTutorName] = useState(propTutorName || '');
    // Estados para crear TutoriaIndividual
    const [showCrearTutoria, setShowCrearTutoria] = useState(false);
    const [selectedAlumno, setSelectedAlumno] = useState(null);
    const [fechaTutoria, setFechaTutoria] = useState(() => new Date().toISOString().slice(0, 10)); // yyyy-mm-dd
    const [motivoTutoria, setMotivoTutoria] = useState('');
    const [submittingTutoria, setSubmittingTutoria] = useState(false);
    // Refs para contenerores DOM donde renderizaremos los portals cuando estemos en modo modal (propTutorId)
    const modalRootRef = useRef(null);
    const crearModalRootRef = useRef(null);

    useEffect(() => {
        if (!tutorId) return;
        cargarTutorados();
        cargarTutorInfo();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tutorId]);

    // Si estamos en modo modal (se pasó propTutorId), creamos contenedores DOM dedicados
    useEffect(() => {
        if (!propTutorId) return undefined;
        // Crear raíz para el modal principal
        const root = document.createElement('div');
        root.className = 'list-tutor-modal-root';
        // asegurar stacking alto para este modal
        root.style.position = 'relative';
        root.style.zIndex = '200000';
        document.body.appendChild(root);
        modalRootRef.current = root;

        // Crear raíz separada para el modal de creación (si se abre debe quedar encima)
        const crearRoot = document.createElement('div');
        crearRoot.className = 'list-tutor-crear-root';
        crearRoot.style.position = 'relative';
        crearRoot.style.zIndex = '300000';
        document.body.appendChild(crearRoot);
        crearModalRootRef.current = crearRoot;

        return () => {
            try {
                if (modalRootRef.current && modalRootRef.current.parentNode) modalRootRef.current.parentNode.removeChild(modalRootRef.current);
            } catch (e) { /* ignore */ }
            try {
                if (crearModalRootRef.current && crearModalRootRef.current.parentNode) crearModalRootRef.current.parentNode.removeChild(crearModalRootRef.current);
            } catch (e) { /* ignore */ }
            modalRootRef.current = null;
            crearModalRootRef.current = null;
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [propTutorId]);

    const cargarTutorados = async () => {
        setLoading(true);
        try {
            const resp = await axios.get(`http://localhost:8082/api/tutorias/alumnosPorMaestro/${tutorId}`);
            setTutorados(resp.data || []);
        } catch (err) {
            setTutorados([]);
            alert('Error al cargar los tutorados del tutor');
        } finally {
            setLoading(false);
        }
    };

    const cargarTutorInfo = async () => {
        // Si el nombre fue pasado por props, lo respetamos (evita otra llamada)
        if (propTutorName) return;
        try {
            const resp = await obtenerMaestroPorId(tutorId);
            const maestro = resp.data;
            if (maestro) setTutorName(`${maestro.nombre || ''} ${maestro.apellidoPaterno || ''} ${maestro.apellidoMaterno || ''}`.trim());
            else setTutorName('Tutor');
        } catch (err) {
            setTutorName('Tutor');
        }
    };

    const handleRemove = async (alumnoId) => {
        if (!tutorId) return;
        if (!window.confirm('¿Estás seguro desasignar este alumno del tutor?')) return;
        setLoading(true);
        try {
            await eliminarTutorado(tutorId, alumnoId);
            await cargarTutorados();
            if (typeof onUpdated === 'function') onUpdated();
            alert('Alumno desasignado correctamente');
        } catch (err) {
            alert('Error al desasignar el tutorado');
        } finally {
            setLoading(false);
        }
    };

    // Abrir modal de creación de tutoría individual para un alumno
    // Se acepta el evento para detener la propagación y evitar que el click cierre el modal padre
    const handleOpenCrearTutoria = (e, alumno) => {
        try {
            if (e && typeof e.preventDefault === 'function') e.preventDefault();
            if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        } catch (err) {
            // no-op
        }
        setSelectedAlumno(alumno);
        setFechaTutoria(new Date().toISOString().slice(0, 10));
        setMotivoTutoria('');
        setShowCrearTutoria(true);
    };

    const handleCloseCrearTutoria = () => {
        setShowCrearTutoria(false);
        setSelectedAlumno(null);
    };

    // Debug: log when showCrearTutoria cambia
    useEffect(() => {
    }, [showCrearTutoria]);

    // Crear o asegurar relación Tutor-Tutorado y luego crear TutoriaIndividual
    const handleCrearTutoriaIndividual = async () => {
        if (!tutorId || !selectedAlumno) return;
        if (!fechaTutoria) {
            alert('Selecciona una fecha para la tutoría');
            return;
        }

        setSubmittingTutoria(true);
        try {
            // 1) Buscar la relación existente entre tutor y alumno
            let relationId = null;
            try {
                const resp = await axios.get(`http://localhost:8082/api/tutorias/tutoriasPorAlumno/${selectedAlumno.id}`);
                const relations = resp.data || [];
                const found = relations.find(r => {
                    const maestroId = r?.maestro?.idMaestro ?? r?.maestro?.id ?? r?.maestro?.idMaestro;
                    return Number(maestroId) === Number(tutorId);
                });
                if (found) {
                    relationId = found.idTutoria ?? found.id ?? found.id_tutoria ?? null;
                }
            } catch (err) {
                // Ignorar, intentaremos crear la relación
            }

            // 2) Si no existe la relación, crearla (POST /api/tutorias)
            if (!relationId) {
                const payloadRel = { maestro: { idMaestro: tutorId }, alumno: { id: selectedAlumno.id } };
                const createRelResp = await axios.post('http://localhost:8082/api/tutorias', payloadRel);
                const created = createRelResp.data || {};
                relationId = created.idTutoria ?? created.id ?? created.id_tutoria ?? null;
            }

            if (!relationId) throw new Error('No se pudo obtener ni crear la relación Tutor-Tutorado');

            // 3) Crear la TutoriaIndividual
            const payloadTutoria = {
                fecha: fechaTutoria,
                motivoTutoria: motivoTutoria || 'Sin motivo especificado',
                idTutorTutorado: relationId
            };

            await axios.post('http://localhost:8082/api/tutorias-individuales', payloadTutoria);

            alert('Tutoría individual creada correctamente');
            setShowCrearTutoria(false);
            if (typeof onUpdated === 'function') onUpdated();
        } catch (err) {
            alert('Error al crear la tutoría individual');
            } finally {
            setSubmittingTutoria(false);
        }
    };

    

    // Render como modal si recibió tutorId por props
    if (propTutorId) {
        // Renderizamos el modal principal dentro del root dedicado (si existe) para evitar que el modal padre lo cubra.
        const mainRoot = modalRootRef.current || document.body;
        return ReactDOM.createPortal(
            <>
                <div className="modal-backdrop-custom" onClick={() => onClose && onClose()} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 10 }}></div>
                <div className="modal-custom" style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 11 }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Tutorados de {tutorName} {tutorId ? `(#${tutorId})` : ''}</h5>
                                <button type="button" className="btn-close" onClick={() => onClose && onClose()}></button>
                            </div>
                            <div className="modal-body">
                                {loading ? (
                                    <div className="loading-state">
                                        <i className='bx bx-loader-alt bx-spin'></i> Cargando tutorados...
                                    </div>
                                ) : tutorados.length === 0 ? (
                                    <div className="empty-state">
                                        <i className='bx bx-user-x'></i> Este tutor no tiene tutorados asignados.
                                    </div>
                                ) : (
                                    <table className="table table-hover">
                                        <thead>
                                            <tr>
                                                <th>No. Control</th>
                                                <th>Nombre</th>
                                                <th>Carrera</th>
                                                <th>Estado</th>
                                                <th>Acción</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {tutorados.map(tutorado => (
                                                <tr key={tutorado.id}>
                                                    <td>{tutorado.numeroControl}</td>
                                                    <td>{`${tutorado.nombreAlumno || ''} ${tutorado.apellidosAlumno || ''}`.trim()}</td>
                                                    <td>{tutorado.abreviaturaCarrera || '-'}</td>
                                                    <td>
                                                        {tutorado.estado ? (
                                                            <span className={`badge-estado ${estadoClass(tutorado.estado)}`}>{tutorado.estado}</span>
                                                        ) : '-'}
                                                    </td>
                                                    <td>
                                                        <button
                                                            type="button"
                                                            className="action-btn-tutor btn-tutor-delete"
                                                            onClick={() => handleRemove(tutorado.id)}
                                                            title="Desasignar Tutorado"
                                                            style={{ fontSize: '11px', padding: '4px 8px' }}
                                                        >
                                                            <i className="bx bx-user-minus"></i>
                                                        </button>
                                                        {/* Botón para crear TutoriaIndividual */}
                                                        <button
                                                            type="button"
                                                            className="action-btn-tutor btn-tutor-create"
                                                            onClick={(e) => handleOpenCrearTutoria(e, tutorado)}
                                                            title="Crear Tutoria Individual"
                                                            style={{ fontSize: '11px', padding: '4px 8px', marginLeft: '6px' }}
                                                        >
                                                            <i className="bx bx-plus-medical"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn-modal-secondary" onClick={() => onClose && onClose()}>Cerrar</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Modal crear TutoriaIndividual (renderizado via portal en root dedicado para asegurar que quede encima) */}
                {showCrearTutoria && ReactDOM.createPortal(
                    <>
                        <div
                            className="modal-backdrop-custom"
                            onClick={(e) => { e.stopPropagation(); handleCloseCrearTutoria(); }}
                            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 20 }}
                        ></div>
                        <div
                            className="modal-custom"
                            onClick={(e) => e.stopPropagation()}
                            style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 21 }}
                        >
                            <div className="modal-dialog">
                                <div className="modal-content">
                                    <div className="modal-header">
                                        <h5 className="modal-title">Crear Tutoria Individual para {selectedAlumno ? `${selectedAlumno.nombreAlumno || ''} ${selectedAlumno.apellidosAlumno || ''}`.trim() : ''}</h5>
                                        <button type="button" className="btn-close" onClick={handleCloseCrearTutoria}></button>
                                    </div>
                                    <div className="modal-body">
                                        <div className="form-group">
                                            <label>Fecha</label>
                                            <input type="date" className="form-control" value={fechaTutoria} onChange={(e) => setFechaTutoria(e.target.value)} />
                                        </div>
                                        <div className="form-group" style={{ marginTop: '8px' }}>
                                            <label>Motivo</label>
                                            <textarea className="form-control" rows={3} value={motivoTutoria} onChange={(e) => setMotivoTutoria(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="modal-footer">
                                        <button type="button" className="btn-modal-secondary" onClick={handleCloseCrearTutoria}>Cancelar</button>
                                        <button type="button" className="btn-modal-primary" onClick={handleCrearTutoriaIndividual} disabled={submittingTutoria}>{submittingTutoria ? 'Creando...' : 'Crear Tutoria'}</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>,
                    crearModalRootRef.current || document.body
                )}
            </>,
            mainRoot
        );
    }

    // Render como página si no vienen props (se usa con la ruta)
    return (
        <div className="page-container">
            <div className="page-header">
                <button type="button" className="btn-back" onClick={() => navigate(-1)}>← Volver</button>
                <h2>Tutorados de {tutorName} {tutorId ? `(#${tutorId})` : ''}</h2>
            </div>

            <div className="page-content">
                {loading ? (
                    <div className="loading-state">
                        <i className='bx bx-loader-alt bx-spin'></i> Cargando tutorados...
                    </div>
                ) : tutorados.length === 0 ? (
                    <div className="empty-state">
                        <i className='bx bx-user-x'></i> Este tutor no tiene tutorados asignados.
                    </div>
                ) : (
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>No. Control</th>
                                <th>Nombre</th>
                                <th>Carrera</th>
                                <th>Estado</th>
                                <th>Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tutorados.map(tutorado => (
                                <tr key={tutorado.id}>
                                    <td>{tutorado.numeroControl}</td>
                                    <td>{`${tutorado.nombreAlumno || ''} ${tutorado.apellidosAlumno || ''}`.trim()}</td>
                                    <td>{tutorado.abreviaturaCarrera || '-'}</td>
                                    <td>
                                        {tutorado.estado ? (
                                            <span className={`badge-estado ${estadoClass(tutorado.estado)}`}>{tutorado.estado}</span>
                                        ) : '-'}
                                    </td>
                                    <td>
                                        <button
                                            type="button"
                                            className="action-btn-tutor btn-tutor-delete"
                                            onClick={() => handleRemove(tutorado.id)}
                                            title="Desasignar Tutorado"
                                            style={{ fontSize: '11px', padding: '4px 8px' }}
                                        >
                                            <i className="bx bx-user-minus"></i>
                                        </button>
                                        <button
                                            type="button"
                                            className="action-btn-tutor btn-tutor-create"
                                            onClick={(e) => handleOpenCrearTutoria(e, tutorado)}
                                            title="Crear Tutoria Individual"
                                            style={{ fontSize: '11px', padding: '4px 8px', marginLeft: '6px' }}
                                        >
                                            <i className="bx bx-plus-medical"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Modal crear TutoriaIndividual para modo página (render via portal) */}
            {showCrearTutoria && ReactDOM.createPortal(
                <>
                    <div
                        className="modal-backdrop-custom"
                        onClick={(e) => { e.stopPropagation(); handleCloseCrearTutoria(); }}
                        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 2000 }}
                    ></div>
                    <div
                        className="modal-custom"
                        onClick={(e) => e.stopPropagation()}
                        style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 2001 }}
                    >
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Crear Tutoria Individual para {selectedAlumno ? `${selectedAlumno.nombreAlumno || ''} ${selectedAlumno.apellidosAlumno || ''}`.trim() : ''}</h5>
                                    <button type="button" className="btn-close" onClick={handleCloseCrearTutoria}></button>
                                </div>
                                <div className="modal-body">
                                    <div className="form-group">
                                        <label>Fecha</label>
                                        <input type="date" className="form-control" value={fechaTutoria} onChange={(e) => setFechaTutoria(e.target.value)} />
                                    </div>
                                    <div className="form-group" style={{ marginTop: '8px' }}>
                                        <label>Motivo</label>
                                        <textarea className="form-control" rows={3} value={motivoTutoria} onChange={(e) => setMotivoTutoria(e.target.value)} />
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn-modal-secondary" onClick={handleCloseCrearTutoria}>Cancelar</button>
                                    <button type="button" className="btn-modal-primary" onClick={handleCrearTutoriaIndividual} disabled={submittingTutoria}>{submittingTutoria ? 'Creando...' : 'Crear Tutoria'}</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>,
                document.body
            )}
        </div>
    );
}

// Componente presentacional reutilizable: solo muestra la tabla y botones (no gestiona modales)
export function TutoradosContent({ tutorados, loading, onRemove, onOpenCrearTutoria }) {
    return (
        <>
            {loading ? (
                <div className="loading-state">
                    <i className='bx bx-loader-alt bx-spin'></i> Cargando tutorados...
                </div>
            ) : tutorados.length === 0 ? (
                <div className="empty-state">
                    <i className='bx bx-user-x'></i> Este tutor no tiene tutorados asignados.
                </div>
            ) : (
                <table className="table table-hover">
                    <thead>
                        <tr>
                            <th>No. Control</th>
                            <th>Nombre</th>
                            <th>Carrera</th>
                            <th>Estado</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tutorados.map(tutorado => (
                            <tr key={tutorado.id}>
                                <td>{tutorado.numeroControl}</td>
                                <td>{`${tutorado.nombreAlumno || ''} ${tutorado.apellidosAlumno || ''}`.trim()}</td>
                                <td>{tutorado.abreviaturaCarrera || '-'}</td>
                                <td>
                                    {tutorado.estado ? (
                                        <span className={`badge-estado ${estadoClass(tutorado.estado)}`}>{tutorado.estado}</span>
                                    ) : '-'}
                                </td>
                                <td>
                                    <button
                                        type="button"
                                        className="action-btn-tutor btn-tutor-delete"
                                        onClick={() => onRemove && onRemove(tutorado.id)}
                                        title="Desasignar Tutorado"
                                        style={{ fontSize: '11px', padding: '4px 8px' }}
                                    >
                                        <i className="bx bx-user-minus"></i>
                                    </button>
                                    {/* Botón para crear TutoriaIndividual */}
                                    <button
                                        type="button"
                                        className="action-btn-tutor btn-tutor-create"
                                        onClick={(e) => onOpenCrearTutoria && onOpenCrearTutoria(e, tutorado)}
                                        title="Crear Tutoria Individual"
                                        style={{ fontSize: '11px', padding: '4px 8px', marginLeft: '6px' }}
                                    >
                                        <i className="bx bx-plus-medical"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </>
    );
}
