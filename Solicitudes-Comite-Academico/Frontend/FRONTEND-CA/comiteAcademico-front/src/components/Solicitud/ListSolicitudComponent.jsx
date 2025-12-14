import React, { useEffect, useState } from "react";
import {
  obtenerTodasSolicitudes,
  eliminarSolicitud,
  cambiarEstadoSolicitud,
  verificarRecomendacion,
  verificarDictamen
} from "../../service/SolicitudService";
import { RecomendacionModal } from "../Recomendacion/RecomendacionModal";
import { jsPDF } from "jspdf";
import { useNavigate } from "react-router-dom";
import { 
  Search, 
  Filter, 
  Download, 
  Edit, 
  Trash2, 
  CheckCircle, 
  XCircle, 
  FileText,
  User,
  BookOpen,
  Calendar,
  Plus,
  Eye,
  FileCheck
} from "lucide-react";
import "../../styles/tables1.css";

export const ListSolicitudComponent = () => {
  const [solicitudes, setSolicitudes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    estado: "",
    busqueda: ""
  });
  const [modalAbierto, setModalAbierto] = useState(false);
  const [solicitudSeleccionada, setSolicitudSeleccionada] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    cargarSolicitudes();
  }, []);

  const verRecomendacion = (solicitudId) => {
    setSolicitudSeleccionada(solicitudId);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setSolicitudSeleccionada(null);
  };

  const cargarSolicitudes = async () => {
    setLoading(true);
    try {
      const resp = await obtenerTodasSolicitudes();
      const solicitudesConInfo = await Promise.all(
        (resp.data || []).map(async (solicitud) => {
          try {
            const tieneRecomendacion = await verificarRecomendacion(solicitud.id);
            const tieneDictamen = await verificarDictamen(solicitud.id);
            return { ...solicitud, tieneRecomendacion, tieneDictamen };
          } catch (error) {
            return { ...solicitud, tieneRecomendacion: false, tieneDictamen: false };
          }
        })
      );
      setSolicitudes(solicitudesConInfo);
    } catch (error) {
      console.error("Error al cargar solicitudes:", error);
      alert("No se pudieron cargar las solicitudes");
    } finally {
      setLoading(false);
    }
  };

  const solicitudesFiltradas = solicitudes.filter(solicitud => {
    const coincideEstado = !filtros.estado || solicitud.estadoSol === filtros.estado;
    const coincideBusqueda = !filtros.busqueda || 
      solicitud.folio?.toLowerCase().includes(filtros.busqueda.toLowerCase()) ||
      solicitud.alumno?.nombreAlumno?.toLowerCase().includes(filtros.busqueda.toLowerCase()) ||
      solicitud.asunto?.toLowerCase().includes(filtros.busqueda.toLowerCase());
    
    return coincideEstado && coincideBusqueda;
  });

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Está seguro de que desea eliminar esta solicitud?")) return;
    try {
      await eliminarSolicitud(id);
      setSolicitudes((prev) => prev.filter((s) => s.id !== id));
    } catch (error) {
      console.error("Error al eliminar solicitud:", error);
      alert("No se pudo eliminar la solicitud");
    }
  };

  const handleCambiarEstado = async (id, nuevoEstado) => {
    try {
      await cambiarEstadoSolicitud(id, nuevoEstado);
      setSolicitudes((prev) =>
        prev.map((s) => (s.id === id ? { ...s, estadoSol: nuevoEstado } : s))
      );
    } catch (error) {
      console.error("Error al cambiar estado:", error);
      alert("No se pudo cambiar el estado");
    }
  };

  const imprimirPDF = (solicitud) => {
    const alumnoParaPDF = solicitud.alumno;
    if (!alumnoParaPDF) {
      alert("Esta solicitud no tiene datos de alumno asociados.");
      return;
    }

    const doc = new jsPDF();

    // Encabezado institucional
    doc.setFontSize(10);
    doc.text("Instituto Tecnológico de Chilpancingo", 105, 15, { align: "center" });
    doc.text("División de Estudios Profesionales", 105, 20, { align: "center" });
    doc.line(10, 25, 200, 25);

    // Fecha
    const fecha = solicitud.fecha_creacion
      ? new Date(solicitud.fecha_creacion).toLocaleDateString()
      : new Date().toLocaleDateString();
    doc.setFontSize(12);
    doc.text(`Chilpancingo de los Bravo, Gro., a ${fecha}`, 14, 40);

    // Contenido del PDF
    doc.setFontSize(12);
    doc.text("Asunto:", 14, 50);
    doc.text(solicitud.asunto || "-", 35, 50);

    doc.text("ALDO OLIVAR HERRERA", 14, 65);
    doc.text("JEFE DE LA DIVISIÓN DE ESTUDIOS PROFESIONALES", 14, 72);
    doc.text("INSTITUTO TECNOLÓGICO DE CHILPANCINGO", 14, 79);
    doc.text("P R E S E N T E", 14, 86);

    const cuerpo = `El que suscribe C. ${alumnoParaPDF.nombreAlumno}, estudiante del ${alumnoParaPDF.semestre} semestre, de la carrera ${alumnoParaPDF.carrera?.nombreCarrera || "N/A"} con número de control ${alumnoParaPDF.numeroControl}, solicito de la manera más atenta ${solicitud.descripcion_sol || ""}.`;
    const cuerpoLines = doc.splitTextToSize(cuerpo, 180);
    doc.text(cuerpoLines, 14, 100);

    const filename = `Solicitud Comite Académico-${alumnoParaPDF.numeroControl || "sin-matricula"}.pdf`;
    doc.save(filename);
  };

  const estadisticas = {
    total: solicitudes.length,
    pendientes: solicitudes.filter(s => s.estadoSol === "PENDIENTE").length,
    aprobadas: solicitudes.filter(s => s.estadoSol === "APROBADA").length,
    rechazadas: solicitudes.filter(s => s.estadoSol === "RECHAZADA").length,
    conRecomendacion: solicitudes.filter(s => s.tieneRecomendacion).length
  };

  if (loading) return (
    <div className="list-container">
      <div className="loading-text">
        <div className="loading-spinner"></div>
        Cargando solicitudes...
      </div>
    </div>
  );

  return (
    <div className="list-container">
      {/* Header */}
      <div className="list-header">
        <div>
          <h2 className="list-title">
            <FileText size={32} />
            Gestión de Solicitudes
          </h2>
          <p className="list-subtitle">Administra y revisa las solicitudes del comité académico</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/solicitudes/nuevo")}
        >
          <Plus size={20} />
          Nueva Solicitud
        </button>
      </div>

      {/* Estadísticas */}
      <div className="estadisticas-container">
        <div className="estadistica-card">
          <div className="estadistica-numero">{estadisticas.total}</div>
          <div className="estadistica-label">Total</div>
        </div>
        <div className="estadistica-card">
          <div className="estadistica-numero" style={{color: '#ffc107'}}>
            {estadisticas.pendientes}
          </div>
          <div className="estadistica-label">Pendientes</div>
        </div>
        <div className="estadistica-card">
          <div className="estadistica-numero" style={{color: '#28a745'}}>
            {estadisticas.aprobadas}
          </div>
          <div className="estadistica-label">Aprobadas</div>
        </div>
        <div className="estadistica-card">
          <div className="estadistica-numero" style={{color: '#17a2b8'}}>
            {estadisticas.conRecomendacion}
          </div>
          <div className="estadistica-label">Con Recomendación</div>
        </div>
      </div>

      {/* Filtros */}
      <div className="filtros-container">
        <div className="filtros-grid">
          <div className="filtro-group">
            <label className="filtro-label">
              <Filter size={16} />
              Estado
            </label>
            <select
              className="filtro-select"
              value={filtros.estado}
              onChange={(e) => setFiltros(prev => ({...prev, estado: e.target.value}))}
            >
              <option value="">Todos los estados</option>
              <option value="PENDIENTE">Pendiente</option>
              <option value="APROBADA">Aprobada</option>
              <option value="RECHAZADA">Rechazada</option>
            </select>
          </div>
          <div className="filtro-group">
            <label className="filtro-label">
              <Search size={16} />
              Buscar
            </label>
            <input
              type="text"
              className="filtro-input"
              placeholder="Buscar por folio, alumno o asunto..."
              value={filtros.busqueda}
              onChange={(e) => setFiltros(prev => ({...prev, busqueda: e.target.value}))}
            />
          </div>
        </div>
      </div>

      {/* Tabla */}
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Folio</th>
              <th>Alumno</th>
              <th>Carrera</th>
              <th>Asunto</th>
              <th>Estado</th>
              <th>Recomendación</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {solicitudesFiltradas.length === 0 ? (
              <tr>
                <td colSpan="7" className="no-data">
                  <FileText size={48} />
                  <p>No se encontraron solicitudes</p>
                </td>
              </tr>
            ) : (
              solicitudesFiltradas.map((solicitud) => (
                <tr key={solicitud.id}>
                  <td>
                    <strong className="solicitud-folio">
                      {solicitud.folio}
                    </strong>
                  </td>
                  <td>
                    <div className="solicitud-alumno">
                      <User size={16} />
                      {solicitud.alumno?.nombreAlumno || "N/A"}
                    </div>
                    <div className="solicitud-meta-item">
                      {solicitud.alumno?.numeroControl}
                    </div>
                  </td>
                  <td>
                    <div className="solicitud-carrera">
                      <BookOpen size={16} />
                      {solicitud.alumno?.carrera?.nombre || "N/A"}
                    </div>
                  </td>
                  <td>
                    <div className="solicitud-asunto">
                      {solicitud.asunto}
                    </div>
                  </td>
                  <td>
                    <span
                      className={`estado-tag ${
                        solicitud.estadoSol === "APROBADA"
                          ? "estado-aprobada"
                          : solicitud.estadoSol === "RECHAZADA"
                          ? "estado-rechazada"
                          : "estado-pendiente"
                      }`}
                    >
                      {solicitud.estadoSol === "APROBADA" && <CheckCircle size={12} />}
                      {solicitud.estadoSol === "RECHAZADA" && <XCircle size={12} />}
                      {solicitud.estadoSol}
                    </span>
                  </td>
                  <td>
                    <div className="recomendacion-status">
                      {solicitud.tieneDictamen ? (
                        <span className="recomendacion-badge tiene-dictamen">
                          <FileCheck size={14} />
                          Dictaminada
                        </span>
                      ) : solicitud.tieneRecomendacion ? (
                        <span className="recomendacion-badge tiene-recomendacion">
                          <FileCheck size={14} />
                          Con Recomendación
                        </span>
                      ) : (
                        <span className="recomendacion-badge sin-recomendacion">
                          <FileText size={14} />
                          Sin Recomendación
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="actions-cell">
                    <button
                      className="btn btn-export"
                      onClick={() => imprimirPDF(solicitud)}
                      title="Descargar PDF"
                    >
                      <Download size={16} />
                    </button>

                    {/* Botón condicional para recomendación en la tabla */}
                    {solicitud.tieneRecomendacion ? (
                      <button
                        className="btn btn-view-recomendacion"
                        onClick={() => verRecomendacion(solicitud.id)}
                        title="Ver Recomendación"
                      >
                        <Eye size={16} />
                      </button>
                    ) : (
                      <button
                        className="btn btn-recomendacion"
                        onClick={() => navigate(`/solicitudes/${solicitud.id}/recomendacion`)}
                        title="Realizar Recomendación"
                      >
                        <FileText size={16} />
                      </button>
                    )}

                    {solicitud.estadoSol !== "APROBADA" && (
                      <button
                        className="btn btn-approve"
                        onClick={() => handleCambiarEstado(solicitud.id, "APROBADA")}
                        title="Aprobar solicitud"
                      >
                        <CheckCircle size={16} />
                      </button>
                    )}

                    {solicitud.estadoSol !== "RECHAZADA" && (
                      <button
                        className="btn btn-reject"
                        onClick={() => handleCambiarEstado(solicitud.id, "RECHAZADA")}
                        title="Rechazar solicitud"
                      >
                        <XCircle size={16} />
                      </button>
                    )}

                    <button
                      className="btn btn-delete"
                      onClick={() => handleEliminar(solicitud.id)}
                      title="Eliminar solicitud"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal FUERA de la tabla - se renderiza una sola vez */}
      <RecomendacionModal
        solicitudId={solicitudSeleccionada}
        isOpen={modalAbierto}
        onClose={cerrarModal}
        tieneDictamen={
          solicitudes.find(s => s.id === solicitudSeleccionada)?.tieneDictamen
        }
      />

    </div>
  );
};

export default ListSolicitudComponent;

{/* 
import React, { useEffect, useState } from "react";
import {
  obtenerTodasSolicitudes,
  eliminarSolicitud,
  cambiarEstadoSolicitud,
} from "../../service/SolicitudService";
import { jsPDF } from "jspdf";
import { useNavigate } from "react-router-dom";
import { 
  Search, 
  Filter, 
  Download, 
  Edit, 
  Trash2, 
  CheckCircle, 
  XCircle, 
  FileText,
  User,
  BookOpen,
  Calendar,
  Plus
} from "lucide-react";
import "../../styles/tables1.css";

export const ListSolicitudComponent = () => {
  const [solicitudes, setSolicitudes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    estado: "",
    busqueda: ""
  });
  const navigate = useNavigate();

  useEffect(() => {
    cargarSolicitudes();
  }, []);

  const cargarSolicitudes = async () => {
    setLoading(true);
    try {
      const resp = await obtenerTodasSolicitudes();
      setSolicitudes(resp.data || []);
    } catch (error) {
      console.error("Error al cargar solicitudes:", error);
      alert("No se pudieron cargar las solicitudes");
    } finally {
      setLoading(false);
    }
  };

  const solicitudesFiltradas = solicitudes.filter(solicitud => {
    const coincideEstado = !filtros.estado || solicitud.estadoSol === filtros.estado;
    const coincideBusqueda = !filtros.busqueda || 
      solicitud.folio?.toLowerCase().includes(filtros.busqueda.toLowerCase()) ||
      solicitud.alumno?.nombreAlumno?.toLowerCase().includes(filtros.busqueda.toLowerCase()) ||
      solicitud.asunto?.toLowerCase().includes(filtros.busqueda.toLowerCase());
    
    return coincideEstado && coincideBusqueda;
  });

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Está seguro de que desea eliminar esta solicitud?")) return;
    try {
      await eliminarSolicitud(id);
      setSolicitudes((prev) => prev.filter((s) => s.id !== id));
    } catch (error) {
      console.error("Error al eliminar solicitud:", error);
      alert("No se pudo eliminar la solicitud");
    }
  };

  const handleCambiarEstado = async (id, nuevoEstado) => {
    try {
      await cambiarEstadoSolicitud(id, nuevoEstado);
      setSolicitudes((prev) =>
        prev.map((s) => (s.id === id ? { ...s, estadoSol: nuevoEstado } : s))
      );
    } catch (error) {
      console.error("Error al cambiar estado:", error);
      alert("No se pudo cambiar el estado");
    }
  };

  const imprimirPDF = (solicitud) => {
    const alumnoParaPDF = solicitud.alumno;
    if (!alumnoParaPDF) {
      alert("Esta solicitud no tiene datos de alumno asociados.");
      return;
    }

    const doc = new jsPDF();

    // Encabezado institucional
    doc.setFontSize(10);
    doc.text("Instituto Tecnológico de Chilpancingo", 105, 15, { align: "center" });
    doc.text("División de Estudios Profesionales", 105, 20, { align: "center" });
    doc.line(10, 25, 200, 25);

    // Fecha
    const fecha = solicitud.fecha_creacion
      ? new Date(solicitud.fecha_creacion).toLocaleDateString()
      : new Date().toLocaleDateString();
    doc.setFontSize(12);
    doc.text(`Chilpancingo de los Bravo, Gro., a ${fecha}`, 14, 40);

    // Contenido del PDF (igual que antes)
    doc.setFontSize(12);
    doc.text("Asunto:", 14, 50);
    doc.text(solicitud.asunto || "-", 35, 50);

    doc.text("ALDO OLIVAR HERRERA", 14, 65);
    doc.text("JEFE DE LA DIVISIÓN DE ESTUDIOS PROFESIONALES", 14, 72);
    doc.text("INSTITUTO TECNOLÓGICO DE CHILPANCINGO", 14, 79);
    doc.text("P R E S E N T E", 14, 86);

    const cuerpo = `El que suscribe C. ${alumnoParaPDF.nombreAlumno}, estudiante del ${alumnoParaPDF.semestre} semestre, de la carrera ${alumnoParaPDF.carrera?.nombreCarrera || "N/A"} con número de control ${alumnoParaPDF.numeroControl}, solicito de la manera más atenta ${solicitud.descripcion_sol || ""}.`;
    const cuerpoLines = doc.splitTextToSize(cuerpo, 180);
    doc.text(cuerpoLines, 14, 100);

    const filename = `Solicitud Comite Académico-${alumnoParaPDF.numeroControl || "sin-matricula"}.pdf`;
    doc.save(filename);
  };

  const estadisticas = {
    total: solicitudes.length,
    pendientes: solicitudes.filter(s => s.estadoSol === "PENDIENTE").length,
    aprobadas: solicitudes.filter(s => s.estadoSol === "APROBADA").length,
    rechazadas: solicitudes.filter(s => s.estadoSol === "RECHAZADA").length
  };

  if (loading) return (
    <div className="list-container">
      <div className="loading-text">
        <div className="loading-spinner"></div>
        Cargando solicitudes...
      </div>
    </div>
  );

  return (
    <div className="list-container">
      {/* Header *
      <div className="list-header">
        <div>
          <h2 className="list-title">
            <FileText size={32} />
            Gestión de Solicitudes
          </h2>
          <p className="list-subtitle">Administra y revisa las solicitudes del comité académico</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/solicitudes/nuevo")}
        >
          <Plus size={20} />
          Nueva Solicitud
        </button>
      </div>

      {/* Estadísticas *
      <div className="estadisticas-container">
        <div className="estadistica-card">
          <div className="estadistica-numero">{estadisticas.total}</div>
          <div className="estadistica-label">Total</div>
        </div>
        <div className="estadistica-card">
          <div className="estadistica-numero" style={{color: '#ffc107'}}>
            {estadisticas.pendientes}
          </div>
          <div className="estadistica-label">Pendientes</div>
        </div>
        <div className="estadistica-card">
          <div className="estadistica-numero" style={{color: '#28a745'}}>
            {estadisticas.aprobadas}
          </div>
          <div className="estadistica-label">Aprobadas</div>
        </div>
        <div className="estadistica-card">
          <div className="estadistica-numero" style={{color: '#dc3545'}}>
            {estadisticas.rechazadas}
          </div>
          <div className="estadistica-label">Rechazadas</div>
        </div>
      </div>

      {/* Filtros *
      <div className="filtros-container">
        <div className="filtros-grid">
          <div className="filtro-group">
            <label className="filtro-label">
              <Filter size={16} />
              Estado
            </label>
            <select
              className="filtro-select"
              value={filtros.estado}
              onChange={(e) => setFiltros(prev => ({...prev, estado: e.target.value}))}
            >
              <option value="">Todos los estados</option>
              <option value="PENDIENTE">Pendiente</option>
              <option value="APROBADA">Aprobada</option>
              <option value="RECHAZADA">Rechazada</option>
            </select>
          </div>
          <div className="filtro-group">
            <label className="filtro-label">
              <Search size={16} />
              Buscar
            </label>
            <input
              type="text"
              className="filtro-input"
              placeholder="Buscar por folio, alumno o asunto..."
              value={filtros.busqueda}
              onChange={(e) => setFiltros(prev => ({...prev, busqueda: e.target.value}))}
            />
          </div>
        </div>
      </div>

      {/* Tabla *
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Folio</th>
              <th>Alumno</th>
              <th>Carrera</th>
              <th>Asunto</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {solicitudesFiltradas.length === 0 ? (
              <tr>
                <td colSpan="6" className="no-data">
                  <FileText size={48} />
                  <p>No se encontraron solicitudes</p>
                </td>
              </tr>
            ) : (
              solicitudesFiltradas.map((solicitud) => (
                <tr key={solicitud.id}>
                  <td>
                    <strong className="solicitud-folio">
                      {solicitud.folio}
                    </strong>
                  </td>
                  <td>
                    <div className="solicitud-alumno">
                      <User size={16} />
                      {solicitud.alumno?.nombreAlumno || "N/A"}
                    </div>
                    <div className="solicitud-meta-item">
                      {solicitud.alumno?.numeroControl}
                    </div>
                  </td>
                  <td>
                    <div className="solicitud-carrera">
                      <BookOpen size={16} />
                      {solicitud.alumno?.carrera?.nombre || "N/A"}
                    </div>
                  </td>
                  <td>
                    <div className="solicitud-asunto">
                      {solicitud.asunto}
                    </div>
                  </td>
                  <td>
                    <span
                      className={`estado-tag ${
                        solicitud.estadoSol === "APROBADA"
                          ? "estado-aprobada"
                          : solicitud.estadoSol === "RECHAZADA"
                          ? "estado-rechazada"
                          : "estado-pendiente"
                      }`}
                    >
                      {solicitud.estadoSol === "APROBADA" && <CheckCircle size={12} />}
                      {solicitud.estadoSol === "RECHAZADA" && <XCircle size={12} />}
                      {solicitud.estadoSol}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <button
                      className="btn btn-export"
                      onClick={() => imprimirPDF(solicitud)}
                      title="Descargar PDF"
                    >
                      <Download size={16} />
                    </button>

                    {!solicitud.recomendacion && (
                      <button
                        className="btn btn-recomendacion"
                        onClick={() => navigate(`/solicitudes/${solicitud.id}/recomendacion`)}
                        title="Realizar recomendación"
                      >
                        <FileText size={16} />
                      </button>
                    )}

                    {solicitud.estadoSol !== "APROBADA" && (
                      <button
                        className="btn btn-approve"
                        onClick={() => handleCambiarEstado(solicitud.id, "APROBADA")}
                        title="Aprobar solicitud"
                      >
                        <CheckCircle size={16} />
                      </button>
                    )}

                    {solicitud.estadoSol !== "RECHAZADA" && (
                      <button
                        className="btn btn-reject"
                        onClick={() => handleCambiarEstado(solicitud.id, "RECHAZADA")}
                        title="Rechazar solicitud"
                      >
                        <XCircle size={16} />
                      </button>
                    )}

                    <button
                      className="btn btn-delete"
                      onClick={() => handleEliminar(solicitud.id)}
                      title="Eliminar solicitud"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListSolicitudComponent;
*/}

