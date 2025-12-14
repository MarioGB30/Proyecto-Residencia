import React, { useEffect, useState } from "react";
import ReporteAlumnoService from "../../services/ReporteAlumnoService";
import TutoriaIndividualService from "../../services/TutoriaIndividualService";
import { listMaestrosTutores } from "../../services/MaestroService";
import { obtenerTutoradosPorTutor, actualizarEstadoPorAlumno } from "../../services/TutoriaService";
import "./ReporteComponent.css";
import { listCarreras } from "../../services/CarreraService";

// Helper para mapear el estado a una clase de badge
const estadoClass = (estado) => {
  if (!estado) return "badge-estado--unknown";
  // Normalizar: trim, mayúsculas y colapsar espacios interiores
  const s = String(estado).trim().toUpperCase().replace(/\s+/g, " ");
  if (s === "PENDIENTE") return "badge-estado--pendiente"; // amarillo
  if (s === "LIBERADO") return "badge-estado--liberado"; // verde
  if (s === "NO LIBERADO" || s === "NOLIBERADO") return "badge-estado--no-liberado"; // rojo
  // Fallbacks por si vienen variantes
  if (s.includes("PENDIENTE")) return "badge-estado--pendiente";
  if (s.includes("LIBERADO")) return "badge-estado--liberado";
  if (s.includes("NO")) return "badge-estado--no-liberado";
  return "badge-estado--unknown";
};

// Small inline SVG icons to avoid extra deps (minimalist)
const Chevron = ({ rotated }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={rotated ? "chev rotated" : "chev"}
  >
    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 6L9 17l-5-5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ReporteComponent = () => {
  const [reporte, setReporte] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedRow, setExpandedRow] = useState(null);
  const [detalles, setDetalles] = useState({});
  const [tutorias, setTutorias] = useState({});
  const [carreras, setCarreras] = useState([]);
  const [selectedCarrera, setSelectedCarrera] = useState("");
  const [controlFilter, setControlFilter] = useState("");
  const [tutores, setTutores] = useState([]);
  const [selectedTutor, setSelectedTutor] = useState("");
  const [tutoradoIds, setTutoradoIds] = useState(null); // Set of alumno ids assigned to selected tutor

  useEffect(() => {
    cargarReporte();
    cargarCarreras();
    cargarTutores();
  }, []);

  const cargarTutores = () => {
    listMaestrosTutores()
      .then((res) => setTutores(res.data || []))
      .catch((err) => console.error("Error al cargar tutores", err));
  };

  const cargarReporte = () => {
    setLoading(true);
    ReporteAlumnoService.obtenerReporte()
      .then((response) => {
        setReporte(response.data);
      })
      .catch((error) => {
        console.error("Error al obtener el reporte de asistencias:", error);
      })
      .finally(() => setLoading(false));
  };

  const cargarCarreras = () => {
    listCarreras()
      .then((res) => setCarreras(res.data || []))
      .catch((err) => console.error("Error al cargar carreras", err));
  };

  const cargarReportePorTutor = (idTutor) => {
    if (!idTutor) return cargarReporte();
    setLoading(true);
    ReporteAlumnoService.obtenerReportePorTutor(idTutor)
      .then((response) => {
        setReporte(response.data);
      })
      .catch((error) => {
        console.error("Error al obtener el reporte por tutor:", error);
      })
      .finally(() => setLoading(false));
  };

  const handleSetEstado = (alumnoId, nuevoEstado) => {
    if (!alumnoId) return;
    setLoading(true);
    actualizarEstadoPorAlumno(alumnoId, nuevoEstado)
      .then(() => {
        // refrescar reporte actual (por tutor si hay seleccionado)
        if (selectedTutor) cargarReportePorTutor(selectedTutor);
        else cargarReporte();
      })
      .catch((err) => {
        console.error('Error al actualizar estado:', err);
        alert('No se pudo actualizar el estado. Revisa la consola.');
      })
      .finally(() => setLoading(false));
  };

  const handleDownloadConstancia = async (idAlumno) => {
    if (!idAlumno) return alert('ID de alumno inválido');
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      const base = import.meta.env.VITE_API_BASE || 'http://localhost:8082';
      const resp = await fetch(`${base}/api/pdf/anexo-xvi/${idAlumno}`, {
        method: 'GET',
        headers: {
          'Authorization': token ? `Bearer ${token}` : '',
        },
      });
      if (!resp.ok) throw new Error('Error en la descarga');
      const blob = await resp.blob();
      const url = window.URL.createObjectURL(new Blob([blob], { type: 'application/pdf' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = `ANEXO_XVI_${idAlumno}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Error descargando constancia:', err);
      alert('No se pudo descargar la constancia. Revisa la consola.');
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (id, idTutorado, idAlumno) => {
    if (expandedRow === id) {
      setExpandedRow(null);
    } else {
      setExpandedRow(id);
      cargarDetalles(idTutorado);
      cargarTutorias(idAlumno);
    }
  };

  const cargarDetalles = (idTutorado) => {
    if (!idTutorado) return;
    ReporteAlumnoService.obtenerPorTutorado(idTutorado)
      .then((response) => {
        setDetalles((prev) => ({ ...prev, [idTutorado]: response.data }));
      })
      .catch((error) => console.error("Error al obtener detalles:", error));
  };

  const cargarTutorias = (idAlumno) => {
    if (!idAlumno) return;
    TutoriaIndividualService.obtenerPorAlumno(idAlumno)
      .then((response) => {
        setTutorias((prev) => ({ ...prev, [idAlumno]: response.data }));
      })
      .catch((error) => console.error("Error al obtener tutorías:", error));
  };

  return (
    <div className="reporte-container">
      <h2 className="titulo">📊 Reporte de Asistencias por Alumno</h2>

      <div className="filters">
        <div className="filter-item">
          <label>Filtrar por tutor</label>
          <select
            value={selectedTutor}
            onChange={(e) => {
              const val = e.target.value;
              setSelectedTutor(val);
              if (!val) {
                setTutoradoIds(null);
                cargarReporte();
                return;
              }
              // obtener tutorados del tutor seleccionado y guardar ids
              obtenerTutoradosPorTutor(val)
                .then((resp) => {
                  const list = resp.data || [];
                  // Extraer el id del alumno de diferentes estructuras posibles
                  const ids = new Set(
                    list.map((a) => a.id ?? a.alumno?.id ?? a.idAlumno ?? a.alumnoId ?? a.tutoradoId).filter(Boolean)
                  );
                  setTutoradoIds(ids);
                  // también pedir el reporte filtrado por tutor para obtener 'estado'
                  cargarReportePorTutor(val);
                })
                .catch((err) => {
                  console.error("Error al obtener tutorados por tutor", err);
                  setTutoradoIds(null);
                  cargarReporte();
                });
            }}
          >
            <option value="">Todos los tutores</option>
            {tutores.map((t) => (
              <option key={t.id ?? t.idMaestro} value={String(t.id ?? t.idMaestro)}>
                {t.nombreCompleto ?? `${t.nombre} ${t.apellidos ?? ""}`}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-item">
          <label>Filtrar por carrera</label>
          <select value={selectedCarrera} onChange={(e) => setSelectedCarrera(e.target.value)}>
            <option value="">Todas las carreras</option>
            {carreras.map((c) => (
              <option key={c.idCarrera ?? c.id} value={String(c.idCarrera ?? c.id)}>
                {c.nombreCarrera ?? c.nombre ?? c.nombre_carrera ?? c.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-item">
          <label>Buscar por número de control</label>
          <input
            type="text"
            placeholder="Ej. 201800123"
            value={controlFilter}
            onChange={(e) => setControlFilter(e.target.value)}
          />
        </div>

        <div className="filter-actions">
          <button className="btn-clear" onClick={() => { setSelectedCarrera(""); setControlFilter(""); setSelectedTutor(""); setTutoradoIds(null); cargarReporte(); }}>
            Limpiar
          </button>
        </div>
      </div>

      {loading ? (
        <p className="loading-text">Cargando datos...</p>
      ) : (
        <table className="tabla-reporte">
          <thead>
            <tr>
              <th>ID</th>
              <th>Alumno</th>
              <th>Num. Control</th>
              <th>Actividades</th>
              <th>Asistencias</th>
              <th>Promedio</th>
              <th>Estado</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {reporte.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center">
                  No hay datos disponibles
                </td>
              </tr>
            ) : (
              reporte
                .filter((item) => {
                  // filtro por carrera (comparar nombres, si selectedCarrera no está vacío)
                  if (selectedCarrera) {
                    // compare by carrera id when possible
                    const selectedId = parseInt(selectedCarrera, 10);
                    const itemCarreraId = item.idCarrera ?? (item.carrera && (item.carrera.id || item.carrera.idCarrera)) ?? item.carreraId ?? item.idCarrera;
                    if (itemCarreraId == null) {
                      // fallback: compare by name if no id exists
                      const carreraNombre = item.carrera ?? item.nombreCarrera ?? item.carreraNombre ?? "";
                      if (String(carreraNombre).toLowerCase() !== String(selectedCarrera).toLowerCase()) return false;
                    } else {
                      if (Number(itemCarreraId) !== selectedId) return false;
                    }
                  }
                  // filtro por número de control (incluir si contiene)
                  if (controlFilter) {
                    const num = item.numeroControl ?? item.numero_control ?? "";
                    if (!String(num).toLowerCase().includes(String(controlFilter).toLowerCase())) return false;
                  }
                  // filtro por tutor seleccionado: si hay una lista de tutorados, solo mostrar esos ids
                  if (tutoradoIds && !tutoradoIds.has(item.id)) return false;
                  return true;
                })
                .map((item) => (
                <React.Fragment key={item.id}>
                  <tr
                    className={`fila-principal ${
                      expandedRow === item.id ? "expandida" : ""
                    }`}
                  >
                    <td>{item.id}</td>
                    <td>
                      {item.nombreAlumno} {item.apellidosAlumno}
                    </td>
                    <td>{item.numeroControl}</td>
                    <td className="text-center">
                      <span className="badge stat">{item.totalActividades}</span>
                    </td>
                    <td className="text-center">
                      <span className="badge stat">{item.totalAsistencias}</span>
                    </td>
                    <td className="text-center">
                      <span className="promedio">{item.promedioAsistencias ? item.promedioAsistencias.toFixed(2) : 0}%</span>
                    </td>
                    <td className="text-center">
                      <div style={{display:'flex', gap:8, alignItems:'center', justifyContent:'center'}}>
                        <span className={`badge-estado ${estadoClass(item.estado)}`}>{item.estado ?? "-"}</span>
                        <div style={{display:'flex', gap:6, alignItems:'center'}}>
                          <button className="btn-small btn-success" onClick={() => handleSetEstado(item.id, 'LIBERADO')}>Liberar</button>
                          <button className="btn-small btn-danger" onClick={() => handleSetEstado(item.id, 'NO LIBERADO')}>No liberar</button>
                          <button
                            className="btn-small btn-primary"
                            onClick={() => handleDownloadConstancia(item.id)}
                            disabled={String(item.estado ?? '').trim().toUpperCase() !== 'LIBERADO'}
                            title={String(item.estado ?? '').trim().toUpperCase() === 'LIBERADO' ? 'Descargar constancia' : 'Constancia disponible solo si está LIBERADO'}
                          >
                            Descargar constancia
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="text-center">
                      <button
                        className="btn-toggle"
                        onClick={() => toggleExpand(item.id, item.id, item.id)}
                        aria-expanded={expandedRow === item.id}
                      >
                        <span className="btn-label">{expandedRow === item.id ? "Ocultar" : "Ver más"}</span>
                        <Chevron rotated={expandedRow === item.id} />
                      </button>
                    </td>
                  </tr>

                  {expandedRow === item.id && (
                  <tr className="fila-expandida">
                    <td colSpan="8">
                      <div className="detalle-card">
                        <div className="detalle-column">
                          <h5 className="detalle-title">📋 Detalles de Asistencia</h5>
                          {detalles[item.id]?.length > 0 ? (
                            <ul className="detalle-list">
                              {detalles[item.id].map((d) => (
                                <li key={d.idTutorado} className="detalle-item">
                                  <div className="actividad">
                                    <span className="actividad-nombre">{d.nombreActividad}</span>
                                    <span className="actividad-fecha">{d.fechaAsistencia}</span>
                                  </div>
                                  <div className={"asistencia-pill " + (d.asistencia ? "ok" : "no")}> 
                                    {d.asistencia ? <Check /> : <span className="cross">✕</span>}
                                    <span className="asistencia-text">{d.asistencia ? "Asistió" : "No"}</span>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="texto-vacio">No hay registros de asistencia</p>
                          )}
                        </div>

                        <div className="detalle-column">
                          <h5 className="detalle-title">👨‍🏫 Tutorías Individuales</h5>
                          {tutorias[item.id]?.length > 0 ? (
                            <ul className="detalle-list">
                              {tutorias[item.id].map((t) => (
                                <li key={t.idTutoriaIndividual} className="tutor-item">
                                  <div>
                                    <strong className="tutor-fecha">{t.fecha}</strong>
                                    <div className="tutor-motivo">{t.motivoTutoria}</div>
                                    <div className="tutor-nombre">Tutor: {t.nombreTutor}</div>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="texto-vacio">No hay tutorías registradas</p>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ReporteComponent;



{/* 
import React, { useEffect, useState } from "react";
import ReporteAlumnoService from "../../services/ReporteAlumnoService";
import TutoriaIndividualService from "../../services/TutoriaIndividualService";
import "./ReporteComponent.css";

const ReporteComponent = () => {
  const [reporte, setReporte] = useState([]);
  const [loading, setLoading] = useState(true);

  // Asistencias
  const [detalles, setDetalles] = useState([]);
  const [mostrarDetalles, setMostrarDetalles] = useState(false);
  const [alumnoSeleccionado, setAlumnoSeleccionado] = useState(null);

  // Tutorías
  const [tutorias, setTutorias] = useState([]);
  const [mostrarTutorias, setMostrarTutorias] = useState(false);

  useEffect(() => {
    cargarReporte();
  }, []);

  const cargarReporte = () => {
    setLoading(true);
    ReporteAlumnoService.obtenerReporte()
      .then((response) => {
        setReporte(response.data);
      })
      .catch((error) => {
        console.error("Error al obtener el reporte de asistencias:", error);
      })
      .finally(() => setLoading(false));
  };

  const cargarDetalles = (idTutorado, nombre) => {
    if (!idTutorado) return;
    ReporteAlumnoService.obtenerPorTutorado(idTutorado)
      .then((response) => {
        setDetalles(response.data);
        setAlumnoSeleccionado(nombre);
        setMostrarDetalles(true);
      })
      .catch((error) => {
        console.error("Error al obtener detalles de asistencia:", error);
      });
  };

  const cargarTutorias = (idAlumno, nombre) => {
    if (!idAlumno) return;
    TutoriaIndividualService.obtenerPorAlumno(idAlumno)
      .then((response) => {
        setTutorias(response.data);
        setAlumnoSeleccionado(nombre);
        setMostrarTutorias(true);
      })
      .catch((error) => {
        console.error("Error al obtener tutorías del alumno:", error);
      });
  };

  const cerrarModalDetalles = () => {
    setMostrarDetalles(false);
    setDetalles([]);
    setAlumnoSeleccionado(null);
  };

  const cerrarModalTutorias = () => {
    setMostrarTutorias(false);
    setTutorias([]);
    setAlumnoSeleccionado(null);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">📊 Reporte de Asistencias por Alumno</h2>

      {loading ? (
        <p className="text-center">Cargando datos...</p>
      ) : (
        <div className="table-container">
          <table className="table table-hover table-bordered align-middle">
            <thead className="table-primary text-center">
              <tr>
                <th>ID</th>
                <th>Nombre del Alumno</th>
                <th>Carrera</th>
                <th>Total Actividades</th>
                <th>Total Asistencias</th>
                <th>Promedio (%)</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {reporte.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center">
                    No hay datos disponibles
                  </td>
                </tr>
              ) : (
                reporte.map((item) => (
                  <tr key={item.id}>
                    <td className="text-center">{item.id}</td>
                    <td>
                      {item.nombreAlumno} {item.apellidosAlumno}
                    </td>
                    <td>{item.carrera}</td>
                    <td className="text-center">{item.totalActividades}</td>
                    <td className="text-center">{item.totalAsistencias}</td>
                    <td className="text-center">
                      {item.promedioAsistencias
                        ? item.promedioAsistencias.toFixed(2)
                        : 0}
                      %
                    </td>
                    <td className="text-center d-flex justify-content-center gap-2">
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() =>
                          cargarDetalles(item.id, item.nombreAlumno)
                        }
                      >
                        📋 Detalles
                      </button>
                      <button
                        className="btn btn-sm btn-outline-success"
                        onClick={() =>
                          cargarTutorias(item.id, item.nombreAlumno)
                        }
                      >
                        👨‍🏫 Tutorías
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal de detalles de asistencia *
      {mostrarDetalles && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h5 className="text-center mb-3">
              📋 Detalles de Asistencia - {alumnoSeleccionado}
            </h5>

            <table className="table table-bordered table-striped">
              <thead className="table-secondary text-center">
                <tr>
                  <th>Actividad</th>
                  <th>Fecha</th>
                  <th>Asistencia</th>
                </tr>
              </thead>
              <tbody>
                {detalles.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-center">
                      No hay registros
                    </td>
                  </tr>
                ) : (
                  detalles.map((d) => (
                    <tr key={d.id}>
                      <td>{d.nombreActividad}</td>
                      <td className="text-center">{d.fechaAsistencia}</td>
                      <td className="text-center">
                        {d.asistencia ? "✅ Asistió" : "❌ No asistió"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            <div className="text-center mt-3">
              <button className="btn btn-secondary" onClick={cerrarModalDetalles}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de tutorías *
      {mostrarTutorias && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h5 className="text-center mb-3">
              👨‍🏫 Tutorías Individuales - {alumnoSeleccionado}
            </h5>

            <table className="table table-bordered table-striped">
              <thead className="table-secondary text-center">
                <tr>
                  <th>Fecha</th>
                  <th>Motivo</th>
                  <th>Tutor</th>
                </tr>
              </thead>
              <tbody>
                {tutorias.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-center">
                      No hay tutorías registradas
                    </td>
                  </tr>
                ) : (
                  tutorias.map((t) => (
                    <tr key={t.idTutoriaIndividual}>
                      <td className="text-center">{t.fecha}</td>
                      <td>{t.motivoTutoria}</td>
                      <td>{t.nombreTutor}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            <div className="text-center mt-3">
              <button className="btn btn-secondary" onClick={cerrarModalTutorias}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReporteComponent;
*/}


