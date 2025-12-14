import { useEffect, useState, useRef, useContext } from 'react';
import { listActividades, deleteActividad } from '../../services/ActividadService';
import { listActividadesPorTutor, getTutorIdFromToken } from '../../services/ActividadTutorService';
import { getByNumeroSemestre } from '../../services/SemestreActividadService';
import { getByCarrera } from '../../services/CarreraActividadService';
import { listSemestres } from '../../services/SemestreService';
import { listCarreras } from '../../services/CarreraService';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import './ListActividad.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

export const ListActividadComponent = () => {
    const [actividades, setActividades] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [semestreFiltro, setSemestreFiltro] = useState('');
    const [carreraFiltro, setCarreraFiltro] = useState('');
    const [semestres, setSemestres] = useState([]);
    const [carreras, setCarreras] = useState([]);
    const navigate = useNavigate();
    const [downloadingPdf, setDownloadingPdf] = useState(false);
    const firstFilterRun = useRef(true);
    const authContext = useContext(AuthContext);
    const user = authContext?.user || null;

    useEffect(() => {
        cargarActividades();
        cargarSemestres();
        cargarCarreras();
    }, [user?.role]);

    function cargarActividades() {
        setLoading(true);
        setError(null);
        
        // Si es TUTOR, cargar solo sus actividades
        if (user?.role === 'TUTOR' || user?.role === 'ROLE_TUTOR') {
            const tutorId = getTutorIdFromToken();
            if (!tutorId) {
                setError('No se pudo obtener el id del tutor');
                setLoading(false);
                return;
            }
            listActividadesPorTutor(tutorId)
                .then((response) => {
                    if (response.data && Array.isArray(response.data)) {
                        setActividades(response.data);
                    } else {
                        setActividades([]);
                    }
                })
                .catch((error) => {
                    console.error('Error al obtener actividades del tutor:', error);
                    setError('Error al cargar actividades del tutor.');
                    setActividades([]);
                })
                .finally(() => setLoading(false));
        } else {
            // Si es ADMIN u otro rol, cargar todas las actividades
            listActividades()
                .then((response) => {
                    if (response.data && Array.isArray(response.data)) {
                        setActividades(response.data);
                    } else {
                        console.warn("Formato inesperado en listActividades:", response.data);
                        setActividades([]);
                    }
                })
                .catch((error) => {
                    console.error('Error al obtener actividades:', error);
                    setError("Error al cargar actividades.");
                    setActividades([]);
                })
                .finally(() => setLoading(false));
        }
    }

    // Descargar PDF de actividades filtradas por semestre y carrera
    const descargarPdfActividades = async () => {
        // Validar que ambos filtros estén aplicados y no sean los valores especiales
        if (!semestreFiltro || !carreraFiltro || semestreFiltro === 'sin-semestre' || carreraFiltro === 'sin-carrera') {
            alert('Para descargar el PDF debes aplicar tanto Semestre como Carrera (no seleccionados como "sin-")');
            return;
        }

        try {
            setDownloadingPdf(true);
            // Construir URL (se agrega parametro carreraId por compatibilidad si el backend lo soporta)
            const baseUrl = `http://localhost:8082/api/actividades-pdf/semestre/${encodeURIComponent(semestreFiltro)}`;
            const url = `${baseUrl}?carreraId=${encodeURIComponent(carreraFiltro)}`;

            const resp = await fetch(url, {
                method: 'GET',
                headers: { 'Accept': 'application/pdf' },
            });

            if (!resp.ok) {
                const txt = await resp.text();
                throw new Error(`Error al generar PDF: ${resp.status} ${txt}`);
            }

            const blob = await resp.blob();
            // Obtener nombre sugerido desde headers si existe
            const cd = resp.headers.get('content-disposition');
            let filename = `actividades_semestre_${semestreFiltro}.pdf`;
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
            console.error('Error descargando PDF:', error);
            alert('Ocurrió un error al descargar el PDF: ' + (error.message || error));
        } finally {
            setDownloadingPdf(false);
        }
    };

    function cargarSemestres() {
        listSemestres()
            .then((response) => {
                if (Array.isArray(response.data)) {
                    const ordenados = response.data.sort((a, b) => a.numeroSemestre - b.numeroSemestre);
                    setSemestres(ordenados);
                }
            })
            .catch((error) => console.error("Error al obtener semestres:", error));
    }

    function cargarCarreras() {
        listCarreras()
            .then((response) => {
                if (Array.isArray(response.data)) {
                    setCarreras(response.data);
                }
            })
            .catch((error) => console.error("Error al obtener carreras:", error));
    }

    // 🔍 FILTRO combinado: semestre + carrera
    async function filtrarActividades() {
        setLoading(true);
        setError(null);

        try {
            let actividadesFiltradas = [];

            // Si selecciona ambos filtros, cruzar los resultados
            if (semestreFiltro && carreraFiltro && semestreFiltro !== "sin-semestre" && carreraFiltro !== "sin-carrera") {
                const [porSemestre, porCarrera] = await Promise.all([
                    getByNumeroSemestre(semestreFiltro),
                    getByCarrera(carreraFiltro)
                ]);

                const setIdsCarrera = new Set(porCarrera.data.map((ca) => ca.idActividad));
                actividadesFiltradas = porSemestre.data.filter((sa) => setIdsCarrera.has(sa.idActividad));

            } else if (semestreFiltro === "sin-semestre") {
                // Actividades SIN semestre asignado
                const [todas, asignadas] = await Promise.all([
                    listActividades(),
                    Promise.all(semestres.map((s) => getByNumeroSemestre(s.numeroSemestre)))
                ]);

                const idsAsignados = new Set(
                    asignadas.flatMap((res) => res.data.map((a) => a.idActividad))
                );

                actividadesFiltradas = todas.data.filter(
                    (a) => !idsAsignados.has(a.idActividad)
                );

            } else if (carreraFiltro === "sin-carrera") {
                // Actividades SIN carrera asignada
                const [todas, asignadas] = await Promise.all([
                    listActividades(),
                    Promise.all(carreras.map((c) => getByCarrera(c.idCarrera)))
                ]);

                const idsAsignados = new Set(
                    asignadas.flatMap((res) => res.data.map((a) => a.idActividad))
                );

                actividadesFiltradas = todas.data.filter(
                    (a) => !idsAsignados.has(a.idActividad)
                );

            } else if (semestreFiltro) {
                // Solo semestre
                const resp = await getByNumeroSemestre(semestreFiltro);
                actividadesFiltradas = resp.data;
            } else if (carreraFiltro) {
                // Solo carrera
                const resp = await getByCarrera(carreraFiltro);
                actividadesFiltradas = resp.data;
            } else {
                // Sin filtros
                const resp = await listActividades();
                actividadesFiltradas = resp.data;
            }

            setActividades(actividadesFiltradas);
        } catch (error) {
            console.error("Error al filtrar actividades:", error);
            setError("Error al aplicar filtros.");
        } finally {
            setLoading(false);
        }
    }

    function limpiarFiltros() {
        setSemestreFiltro('');
        setCarreraFiltro('');
        cargarActividades();
    }

    function clearSemestre() {
        if (!semestreFiltro) return;
        setSemestreFiltro('');
        // aplicar cambios inmediatamente
        cargarActividades();
    }

    function clearCarrera() {
        if (!carreraFiltro) return;
        setCarreraFiltro('');
        cargarActividades();
    }

    // Auto-aplicar filtros al cambiar selects (debounce)
    useEffect(() => {
        if (firstFilterRun.current) { firstFilterRun.current = false; return; }
        const handler = setTimeout(() => {
            filtrarActividades();
        }, 450);
        return () => clearTimeout(handler);
    }, [semestreFiltro, carreraFiltro]);

    function eliminarActividadHandler(id, nombre) {
        if (window.confirm(`¿Desea eliminar la actividad "${nombre}" (ID: ${id})?`)) {
            deleteActividad(id)
                .then(() => {
                    alert(`Actividad "${nombre}" eliminada correctamente.`);
                    cargarActividades();
                })
                .catch((error) => {
                    console.error(`Error al eliminar actividad ${id}:`, error);
                    alert("Error al eliminar la actividad.");
                });
        }
    }

    if (loading) {
        return (
            <div className="list-actividad-container">
                <div className="loading-state">
                    <i className="bi bi-arrow-clockwise"></i>
                    <p>Cargando actividades...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="list-actividad-container">
            {/* Header */}
            <div className="list-view-header">
                <h1 className="list-view-title">
                    <i className="bi bi-calendar-check-fill"></i> Gestión de Actividades
                </h1>
                <button
                    type="button"
                    className="btn-add-item"
                    onClick={() => navigate('/actividades/formulario')}
                >
                    <i className="bi bi-plus-lg"></i> Nueva Actividad
                </button>
            </div>

            {/* 🔽 Filtros combinados (se aplican automáticamente al cambiar) */}
            <div className="filter-container">
                <div className="filter-group">
                    <label htmlFor="semestreFiltro">
                        <i className="bi bi-funnel-fill"></i>
                        <span className="filter-label-text">Semestre</span>
                    </label>
                    <div className="filter-control">
                        <select
                            id="semestreFiltro"
                            className="filter-select"
                            value={semestreFiltro}
                            onChange={(e) => setSemestreFiltro(e.target.value)}
                            title="Filtrar por semestre"
                        >
                            <option value="">-- Todos --</option>
                            {semestres.map((s) => (
                                <option key={s.idSemestre} value={s.numeroSemestre}>
                                    {`Sem ${s.numeroSemestre} (${s.periodo})`}
                                </option>
                            ))}
                            <option value="sin-semestre">🗂️ Sin semestre asignado</option>
                        </select>
                        <button className="btn-clear-single" onClick={clearSemestre} title="Limpiar semestre">
                            <i className="bi bi-x-circle-fill"></i>
                        </button>
                    </div>
                </div>

                <div className="filter-group">
                    <label htmlFor="carreraFiltro">
                        <i className="bi bi-mortarboard-fill"></i>
                        <span className="filter-label-text">Carrera</span>
                    </label>
                    <div className="filter-control">
                        <select
                            id="carreraFiltro"
                            className="filter-select"
                            value={carreraFiltro}
                            onChange={(e) => setCarreraFiltro(e.target.value)}
                            title="Filtrar por carrera"
                        >
                            <option value="">-- Todas --</option>
                            {carreras.map((c) => (
                                <option key={c.idCarrera} value={c.idCarrera}>
                                    {c.nombre} ({c.abreviatura})
                                </option>
                            ))}
                            <option value="sin-carrera">📋 Sin carrera asignada</option>
                        </select>
                        <button className="btn-clear-single" onClick={clearCarrera} title="Limpiar carrera">
                            <i className="bi bi-x-circle-fill"></i>
                        </button>
                    </div>
                </div>

                <div className="filter-actions">
                    <button className="btn-clear-filter" onClick={limpiarFiltros} title="Limpiar ambos filtros">
                        <i className="bi bi-arrow-counterclockwise"></i> Limpiar
                    </button>

                    {/* Botón para descargar PDF solo cuando hay ambos filtros aplicados */}
                    <button
                        className="btn-download-pdf"
                        onClick={() => descargarPdfActividades()}
                        disabled={downloadingPdf || !(semestreFiltro && carreraFiltro && semestreFiltro !== 'sin-semestre' && carreraFiltro !== 'sin-carrera')}
                        title={!(semestreFiltro && carreraFiltro) ? 'Aplica semestre y carrera para habilitar' : 'Descargar PDF de actividades filtradas'}
                    >
                        <i className="bi bi-file-earmark-pdf-fill"></i>
                        <span style={{ marginLeft: 8 }}>{downloadingPdf ? 'Descargando...' : 'Descargar PDF'}</span>
                    </button>
                </div>
            </div>

            {/* Error */}
            {error && (
                <div className="error-message">
                    <i className="bi bi-exclamation-triangle-fill"></i> {error}
                </div>
            )}

            {/* Tabla */}
            <div className="data-table-container">
                {actividades.length === 0 ? (
                    <div className="empty-state">
                        <i className="bi bi-calendar-x"></i>
                        <p>No hay actividades registradas.</p>
                    </div>
                ) : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th><i className="bi bi-hash"></i> ID</th>
                                <th><i className="bi bi-card-heading"></i> Nombre</th>
                                <th><i className="bi bi-text-paragraph"></i> Descripción</th>
                                <th><i className="bi bi-calendar-date"></i> Fecha / Periodo</th>
                                <th style={{ textAlign: 'right' }}><i className="bi bi-gear-fill"></i> Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {actividades.map((a) => (
                                <tr key={a.idActividad}>
                                    <td>{a.idActividad}</td>
                                    <td>{a.nombreActividad}</td>
                                    <td>{a.descripcionActividad}</td>
                                    <td>{a.fecha}</td>
                                    <td>
                                        <div className="action-buttons-list">
                                            <button
                                                className="action-btn-list btn-list-details"
                                                onClick={() => navigate(`/actividades/detalles/${a.idActividad}`)}
                                                title="Ver Detalles"
                                            >
                                                <i className="bi bi-eye-fill"></i>
                                            </button>
                                            <button
                                                className="action-btn-list btn-list-edit"
                                                onClick={() => navigate(`/actividades/formulario/editar/${a.idActividad}`)}
                                                title="Editar"
                                            >
                                                <i className="bi bi-pencil-fill"></i>
                                            </button>
                                            <button
                                                className="action-btn-list btn-list-delete"
                                                onClick={() => eliminarActividadHandler(a.idActividad, a.nombreActividad)}
                                                title="Eliminar"
                                            >
                                                <i className="bi bi-trash3-fill"></i>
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

export default ListActividadComponent;



