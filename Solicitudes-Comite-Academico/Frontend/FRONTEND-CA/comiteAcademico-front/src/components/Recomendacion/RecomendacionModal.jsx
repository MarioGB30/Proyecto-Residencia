import React, { useEffect, useState } from "react";
import { 
  X, 
  FileText, 
  User, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  BookOpen,
  Download,
  Loader2,
  ListChecks
} from "lucide-react";
import { useNavigate } from "react-router-dom"; // <-- AGREGAR ESTA IMPORTACIÓN
import { obtenerRecomendacionesPorSolicitud } from "../../service/RecomendacionService";
import { RecomendacionLineamientosService } from "../../service/RecomendacionLineamientoService";
import { jsPDF } from "jspdf";
import "./RecomendacionModal.css";

export const RecomendacionModal = ({ solicitudId, isOpen, onClose, tieneDictamen, recomendacionId }) => {
  const [recomendaciones, setRecomendaciones] = useState([]);
  const [lineamientosPorRecomendacion, setLineamientosPorRecomendacion] = useState({});
  const [loading, setLoading] = useState(false);
  const [loadingLineamientos, setLoadingLineamientos] = useState({});
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // <-- AGREGAR ESTE HOOK

  // Función para transformar los datos planos a objetos anidados - VERSIÓN CORREGIDA
const transformarRecomendacion = (recomendacionPlana) => {
  console.log('Datos recibidos del API:', recomendacionPlana); // Para debug
  
  return {
    ...recomendacionPlana,
    // Crear objeto solicitud anidado
    solicitud: {
      id: recomendacionPlana.solicitudId,
      folio: recomendacionPlana.solicitudFolio,
      asunto: recomendacionPlana.asunto,
      descripcion_sol: recomendacionPlana.descripcionSol,
      alumno: {
        id: recomendacionPlana.solicitudId, // Usar solicitudId como fallback
        nombreAlumno: recomendacionPlana.nombreAlumno, // Campo correcto según el API
        numeroControl: recomendacionPlana.numeroControl, // Campo correcto según el API
        carrera: {
          nombre: recomendacionPlana.carrera // Campo correcto según el API
        }
      }
    },
    // Crear objeto presidenteComite anidado
    presidenteComite: recomendacionPlana.presidenteId ? {
      id: recomendacionPlana.presidenteId,
      nombreEmpleado: recomendacionPlana.presidenteNombre,
      puesto: "Presidente del Comité"
    } : null,
    // Crear objeto reunion anidado
    reunion: recomendacionPlana.reunionId ? {
      id: recomendacionPlana.reunionId,
      lugar: recomendacionPlana.reunionLugar,
      fecha: recomendacionPlana.reunionFecha
    } : null
  };
};

  useEffect(() => {
    if (isOpen && solicitudId) {
      cargarRecomendaciones();
    } else {
      // Limpiar estado cuando el modal se cierra
      setRecomendaciones([]);
      setLineamientosPorRecomendacion({});
      setError(null);
    }
  }, [isOpen, solicitudId]);

  const cargarRecomendaciones = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await obtenerRecomendacionesPorSolicitud(solicitudId);
      const recomendacionesData = response.data || [];
      
      // Transformar los datos planos a objetos anidados
      const recomendacionesTransformadas = recomendacionesData.map(transformarRecomendacion);
      
      setRecomendaciones(recomendacionesTransformadas);
      
      // Cargar lineamientos para cada recomendación
      if (recomendacionesTransformadas.length > 0) {
        cargarLineamientosParaRecomendaciones(recomendacionesTransformadas);
      }
    } catch (error) {
      console.error("Error al cargar recomendaciones:", error);
      setError("No se pudieron cargar las recomendaciones");
    } finally {
      setLoading(false);
    }
  };

  const cargarLineamientosParaRecomendaciones = async (recomendacionesData) => {
    const lineamientosMap = {};
    const loadingMap = {};
    
    // Inicializar estados de carga
    recomendacionesData.forEach(rec => {
      loadingMap[rec.id] = true;
    });
    setLoadingLineamientos(loadingMap);

    try {
      // Cargar lineamientos para cada recomendación en paralelo
      const lineamientosPromises = recomendacionesData.map(async (recomendacion) => {
        try {
          const lineamientos = await RecomendacionLineamientosService.obtenerLineamientosPorRecomendacion(recomendacion.id);
          lineamientosMap[recomendacion.id] = lineamientos;
        } catch (error) {
          console.error(`Error al cargar lineamientos para recomendación ${recomendacion.id}:`, error);
          lineamientosMap[recomendacion.id] = [];
        }
      });

      await Promise.all(lineamientosPromises);
      setLineamientosPorRecomendacion(prev => ({ ...prev, ...lineamientosMap }));
    } finally {
      // Limpiar estados de carga
      const cleanedLoadingMap = {};
      recomendacionesData.forEach(rec => {
        cleanedLoadingMap[rec.id] = false;
      });
      setLoadingLineamientos(cleanedLoadingMap);
    }
  };

  const cargarLineamientosIndividual = async (recomendacionId) => {
    setLoadingLineamientos(prev => ({ ...prev, [recomendacionId]: true }));
    
    try {
      const lineamientos = await RecomendacionLineamientosService.obtenerLineamientosPorRecomendacion(recomendacionId);
      setLineamientosPorRecomendacion(prev => ({
        ...prev,
        [recomendacionId]: lineamientos
      }));
    } catch (error) {
      console.error(`Error al cargar lineamientos para recomendación ${recomendacionId}:`, error);
      setLineamientosPorRecomendacion(prev => ({
        ...prev,
        [recomendacionId]: []
      }));
    } finally {
      setLoadingLineamientos(prev => ({ ...prev, [recomendacionId]: false }));
    }
  };

  const generarPDF = (recomendacion) => {
    const doc = new jsPDF();
    const lineamientos = lineamientosPorRecomendacion[recomendacion.id] || [];

    // Encabezado institucional
    doc.setFontSize(12);
    doc.setTextColor(27, 57, 106);
    doc.text("INSTITUTO TECNOLÓGICO DE CHILPANCINGO", 105, 20, { align: "center" });
    doc.text("COMITÉ ACADÉMICO", 105, 28, { align: "center" });
    doc.setDrawColor(27, 57, 106);
    doc.line(20, 35, 190, 35);

    // Título
    doc.setFontSize(16);
    doc.text("RECOMENDACIÓN ACADÉMICA", 105, 50, { align: "center" });

    // Información de la recomendación
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    
    let yPosition = 70;

    // Folio y número
    doc.text(`Folio: ${recomendacion.folio}`, 20, yPosition);
    doc.text(`Número: ${recomendacion.numeroRecomendacion}`, 150, yPosition);
    yPosition += 10;

    // Fecha de generación
    const fecha = new Date().toLocaleDateString();
    doc.text(`Fecha: ${fecha}`, 20, yPosition);
    yPosition += 15;

    // Información de la solicitud
    doc.setFontSize(12);
    doc.text("INFORMACIÓN DE LA SOLICITUD", 20, yPosition);
    yPosition += 10;
    
    doc.setFontSize(10);
    if (recomendacion.solicitud) {
      doc.text(`Solicitud Folio: ${recomendacion.solicitud.folio}`, 20, yPosition);
      yPosition += 6;
      doc.text(`Asunto: ${recomendacion.solicitud.asunto}`, 20, yPosition);
      yPosition += 6;
      
      if (recomendacion.solicitud.alumno) {
        doc.text(`Alumno: ${recomendacion.solicitud.alumno.nombreAlumno}`, 20, yPosition);
        yPosition += 6;
        doc.text(`Matrícula: ${recomendacion.solicitud.alumno.numeroControl}`, 20, yPosition);
        yPosition += 6;
        if (recomendacion.solicitud.alumno.carrera) {
          doc.text(`Carrera: ${recomendacion.solicitud.alumno.carrera.nombre}`, 20, yPosition);
          yPosition += 6;
        }
      }
    }
    yPosition += 10;

    // Decisión de la recomendación
    doc.setFontSize(12);
    doc.text("DECISIÓN DEL COMITÉ", 20, yPosition);
    yPosition += 10;
    
    doc.setFontSize(10);
    const decision = recomendacion.seRecomienda ? "SÍ SE RECOMIENDA" : "NO SE RECOMIENDA";
    const decisionColor = recomendacion.seRecomienda ? [40, 167, 69] : [220, 53, 69];
    doc.setTextColor(...decisionColor);
    doc.text(`Decisión: ${decision}`, 20, yPosition);
    yPosition += 10;

    // Motivos
    doc.setTextColor(0, 0, 0);
    doc.text("MOTIVOS DE LA RECOMENDACIÓN:", 20, yPosition);
    yPosition += 8;
    
    const motivosLines = doc.splitTextToSize(recomendacion.motivosRecomendacion || "No se especificaron motivos.", 170);
    doc.text(motivosLines, 20, yPosition);
    yPosition += (motivosLines.length * 6) + 10;

    // LINEAMIENTOS APLICADOS
    if (lineamientos.length > 0) {
      doc.setFontSize(12);
      doc.text("LINEAMIENTOS APLICADOS:", 20, yPosition);
      yPosition += 10;
      
      doc.setFontSize(10);
      lineamientos.forEach((lineamiento, index) => {
        if (yPosition > 250) {
          doc.addPage();
          yPosition = 20;
        }
        
        doc.setFont(undefined, 'bold');
        doc.text(`${index + 1}. ${lineamiento.subCapitulo || 'Lineamiento'}`, 20, yPosition);
        yPosition += 6;
        
        doc.setFont(undefined, 'normal');
        const descripcionLines = doc.splitTextToSize(lineamiento.descripcionLineamiento, 170);
        doc.text(descripcionLines, 25, yPosition);
        yPosition += (descripcionLines.length * 6) + 4;
      });
      yPosition += 5;
    }

    // Información de la reunión - AHORA DEBERÍA FUNCIONAR
    if (recomendacion.reunion) {
      if (yPosition > 220) {
        doc.addPage();
        yPosition = 20;
      }
      
      doc.setFontSize(12);
      doc.text("INFORMACIÓN DE LA REUNIÓN", 20, yPosition);
      yPosition += 10;
      
      doc.setFontSize(10);
      doc.text(`Lugar: ${recomendacion.reunion.lugar}`, 20, yPosition);
      yPosition += 6;
      doc.text(`Fecha: ${new Date(recomendacion.reunion.fecha).toLocaleDateString()}`, 20, yPosition);
      yPosition += 10;
    }

    // Presidente del comité - AHORA DEBERÍA FUNCIONAR
    if (recomendacion.presidenteComite) {
      if (yPosition > 240) {
        doc.addPage();
        yPosition = 20;
      }
      
      doc.setFontSize(12);
      doc.text("PRESIDENTE DEL COMITÉ", 20, yPosition);
      yPosition += 10;
      
      doc.setFontSize(10);
      doc.text(`Nombre: ${recomendacion.presidenteComite.nombreEmpleado}`, 20, yPosition);
      yPosition += 6;
      doc.text(`Puesto: ${recomendacion.presidenteComite.puesto}`, 20, yPosition);
    }

    // Firma
    const paginaFinal = doc.internal.getNumberOfPages();
    doc.setPage(paginaFinal);
    yPosition = 250;
    doc.line(120, yPosition, 180, yPosition);
    doc.text("Firma del Presidente", 150, yPosition + 10, { align: "center" });

    doc.save(`Recomendacion-${recomendacion.folio}.pdf`);
  };

  const renderLineamientos = (recomendacionId) => {
    const lineamientos = lineamientosPorRecomendacion[recomendacionId] || [];
    const estaCargando = loadingLineamientos[recomendacionId];

    if (estaCargando) {
      return (
        <div className="lineamientos-loading">
          <Loader2 size={16} className="loading-spinner" />
          <span>Cargando lineamientos...</span>
        </div>
      );
    }

    if (lineamientos.length === 0) {
      return (
        <div className="lineamientos-empty">
          <span>No se aplicaron lineamientos para esta recomendación.</span>
          <button 
            className="btn btn-link"
            onClick={() => cargarLineamientosIndividual(recomendacionId)}
          >
            Reintentar carga
          </button>
        </div>
      );
    }

    return (
      <div className="lineamientos-list">
        {lineamientos.map((lineamiento, idx) => (
          <div key={lineamiento.id || idx} className="lineamiento-item">
            <div className="lineamiento-header">
              <ListChecks size={14} />
              <strong className="lineamiento-subcapitulo">
                {lineamiento.subCapitulo || `Lineamiento ${idx + 1}`}
              </strong>
            </div>
            <div className="lineamiento-descripcion">
              {lineamiento.descripcionLineamiento}
            </div>
          </div>
        ))}
      </div>
    );
  };

  // Función auxiliar para verificar si hay datos
  const tieneDatosReunion = (recomendacion) => {
    return recomendacion.reunion && recomendacion.reunion.lugar;
  };

  const tieneDatosPresidente = (recomendacion) => {
    return recomendacion.presidenteComite && recomendacion.presidenteComite.nombreEmpleado;
  };

  const tieneDatosSolicitud = (recomendacion) => {
    return recomendacion.solicitud && recomendacion.solicitud.folio;
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <FileText size={24} />
            <h2>Recomendación de la Solicitud</h2>
          </div>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {loading ? (
            <div className="loading-state">
              <Loader2 size={32} className="loading-spinner" />
              <p>Cargando recomendación...</p>
            </div>
          ) : error ? (
            <div className="error-state">
              <XCircle size={32} />
              <p>{error}</p>
              <button className="btn btn-primary" onClick={cargarRecomendaciones}>
                Reintentar
              </button>
            </div>
          ) : recomendaciones.length === 0 ? (
            <div className="empty-state">
              <FileText size={48} />
              <h3>No hay recomendaciones</h3>
              <p>No se encontraron recomendaciones para esta solicitud.</p>
            </div>
          ) : (
            <div className="recomendaciones-list">
              {recomendaciones.map((recomendacion, index) => (
                <div key={recomendacion.id || index} className="recomendacion-card">
                  <div className="recomendacion-header">
                    <div className="recomendacion-info">
                      <div className="recomendacion-folio">
                        <FileText size={16} />
                        <strong>{recomendacion.folio}</strong>
                      </div>
                      <div className="recomendacion-numero">
                        Número: {recomendacion.numeroRecomendacion}
                      </div>
                    </div>
                    <div className="recomendacion-actions">
                      <button
                        className="btn btn-export"
                        onClick={() => generarPDF(recomendacion)}
                        title="Descargar PDF"
                      >
                        <Download size={16} />
                        Descargar
                      </button>

                      {/* Botón condicional según dictamen */}
                      {tieneDictamen ? (
                        <button
                          className="btn btn-primary"
                          onClick={() => navigate(`/dictamen/ver/${recomendacion.id}`)}
                          title="Mostrar Dictamen"
                        >
                          <FileText size={16} />
                          Mostrar Dictamen
                        </button>
                      ) : (
                        <button
                          className="btn btn-primary"
                          onClick={() => navigate(`/dictamen/nuevo/${recomendacion.id}`)}
                          title="Realizar Dictamen"
                        >
                          <FileText size={16} />
                          Realizar Dictamen
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="recomendacion-decision">
                    <div className={`decision-badge ${recomendacion.seRecomienda ? 'aprobada' : 'rechazada'}`}>
                      {recomendacion.seRecomienda ? (
                        <>
                          <CheckCircle size={16} />
                          SÍ SE RECOMIENDA
                        </>
                      ) : (
                        <>
                          <XCircle size={16} />
                          NO SE RECOMIENDA
                        </>
                      )}
                    </div>
                  </div>

                  <div className="recomendacion-section">
                    <h4>
                      <BookOpen size={16} />
                      Motivos de la Recomendación
                    </h4>
                    <div className="motivos-content">
                      {recomendacion.motivosRecomendacion || "No se especificaron motivos."}
                    </div>
                  </div>

                  <div className="recomendacion-section">
                    <div className="section-header">
                      <h4>
                        <ListChecks size={16} />
                        Lineamientos Aplicados
                        <span className="lineamientos-count">
                          ({lineamientosPorRecomendacion[recomendacion.id]?.length || 0})
                        </span>
                      </h4>
                      <button 
                        className="btn btn-link btn-sm"
                        onClick={() => cargarLineamientosIndividual(recomendacion.id)}
                        title="Actualizar lineamientos"
                      >
                        Actualizar
                      </button>
                    </div>
                    {renderLineamientos(recomendacion.id)}
                  </div>

                  {/* Información de la Reunión - AHORA CON VERIFICACIÓN */}
                  {tieneDatosReunion(recomendacion) && (
                    <div className="recomendacion-section">
                      <h4>
                        <Calendar size={16} />
                        Información de la Reunión
                      </h4>
                      <div className="reunion-info">
                        <div className="info-item">
                          <strong>Lugar:</strong>
                          <span>{recomendacion.reunion.lugar}</span>
                        </div>
                        <div className="info-item">
                          <strong>Fecha:</strong>
                          <span>{new Date(recomendacion.reunion.fecha).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Presidente del Comité - AHORA CON VERIFICACIÓN */}
                  {tieneDatosPresidente(recomendacion) && (
                    <div className="recomendacion-section">
                      <h4>
                        <User size={16} />
                        Presidente del Comité
                      </h4>
                      <div className="presidente-info">
                        <div className="info-item">
                          <strong>Nombre:</strong>
                          <span>{recomendacion.presidenteComite.nombreEmpleado}</span>
                        </div>
                        <div className="info-item">
                          <strong>Puesto:</strong>
                          <span>{recomendacion.presidenteComite.puesto}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Información de la Solicitud - AHORA CON VERIFICACIÓN */}
                  {tieneDatosSolicitud(recomendacion) && (
                    <div className="recomendacion-section">
                      <h4>
                        <FileText size={16} />
                        Información de la Solicitud
                      </h4>
                      <div className="solicitud-info">
                        <div className="info-item">
                          <strong>Folio:</strong>
                          <span>{recomendacion.solicitud.folio}</span>
                        </div>
                        <div className="info-item">
                          <strong>Asunto:</strong>
                          <span>{recomendacion.solicitud.asunto}</span>
                        </div>
                        {recomendacion.solicitud.alumno && (
                          <>
                            <div className="info-item">
                              <strong>Alumno:</strong>
                              <span>{recomendacion.solicitud.alumno.nombreAlumno}</span>
                            </div>
                            <div className="info-item">
                              <strong>Matrícula:</strong>
                              <span>{recomendacion.solicitud.alumno.numeroControl}</span>
                            </div>
                            {recomendacion.solicitud.alumno.carrera && (
                              <div className="info-item">
                                <strong>Carrera:</strong>
                                <span>{recomendacion.solicitud.alumno.carrera.nombre}</span>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecomendacionModal;



{/** 
import React, { useEffect, useState } from "react";
import { 
  X, 
  FileText, 
  User, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  BookOpen,
  Users,
  Building,
  Download,
  Loader2
} from "lucide-react";
import { obtenerRecomendacionesPorSolicitud } from "../../service/RecomendacionService";
import { jsPDF } from "jspdf";
import "./RecomendacionModal.css";

export const RecomendacionModal = ({ solicitudId, isOpen, onClose }) => {
  const [recomendaciones, setRecomendaciones] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen && solicitudId) {
      cargarRecomendaciones();
    } else {
      // Limpiar estado cuando el modal se cierra
      setRecomendaciones([]);
      setError(null);
    }
  }, [isOpen, solicitudId]);

  const cargarRecomendaciones = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await obtenerRecomendacionesPorSolicitud(solicitudId);
      setRecomendaciones(response.data || []);
    } catch (error) {
      console.error("Error al cargar recomendaciones:", error);
      setError("No se pudieron cargar las recomendaciones");
    } finally {
      setLoading(false);
    }
  };

  const generarPDF = (recomendacion) => {
    const doc = new jsPDF();

    // Encabezado institucional
    doc.setFontSize(12);
    doc.setTextColor(27, 57, 106); // Color institucional #1B396A
    doc.text("INSTITUTO TECNOLÓGICO DE CHILPANCINGO", 105, 20, { align: "center" });
    doc.text("COMITÉ ACADÉMICO", 105, 28, { align: "center" });
    doc.setDrawColor(27, 57, 106);
    doc.line(20, 35, 190, 35);

    // Título
    doc.setFontSize(16);
    doc.text("RECOMENDACIÓN ACADÉMICA", 105, 50, { align: "center" });

    // Información de la recomendación
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    
    let yPosition = 70;

    // Folio y número
    doc.text(`Folio: ${recomendacion.folio}`, 20, yPosition);
    doc.text(`Número: ${recomendacion.numeroRecomendacion}`, 150, yPosition);
    yPosition += 10;

    // Fecha de generación
    const fecha = new Date().toLocaleDateString();
    doc.text(`Fecha: ${fecha}`, 20, yPosition);
    yPosition += 15;

    // Información de la solicitud
    doc.setFontSize(12);
    doc.text("INFORMACIÓN DE LA SOLICITUD", 20, yPosition);
    yPosition += 10;
    
    doc.setFontSize(10);
    if (recomendacion.solicitud) {
      doc.text(`Solicitud Folio: ${recomendacion.solicitud.folio}`, 20, yPosition);
      yPosition += 6;
      doc.text(`Asunto: ${recomendacion.solicitud.asunto}`, 20, yPosition);
      yPosition += 6;
      
      if (recomendacion.solicitud.alumno) {
        doc.text(`Alumno: ${recomendacion.solicitud.alumno.nombreAlumno}`, 20, yPosition);
        yPosition += 6;
        doc.text(`Matrícula: ${recomendacion.solicitud.alumno.numeroControl}`, 20, yPosition);
        yPosition += 6;
      }
    }
    yPosition += 10;

    // Decisión de la recomendación
    doc.setFontSize(12);
    doc.text("DECISIÓN DEL COMITÉ", 20, yPosition);
    yPosition += 10;
    
    doc.setFontSize(10);
    const decision = recomendacion.seRecomienda ? "SÍ SE RECOMIENDA" : "NO SE RECOMIENDA";
    const decisionColor = recomendacion.seRecomienda ? [40, 167, 69] : [220, 53, 69];
    doc.setTextColor(...decisionColor);
    doc.text(`Decisión: ${decision}`, 20, yPosition);
    yPosition += 10;

    // Motivos
    doc.setTextColor(0, 0, 0);
    doc.text("MOTIVOS DE LA RECOMENDACIÓN:", 20, yPosition);
    yPosition += 8;
    
    const motivosLines = doc.splitTextToSize(recomendacion.motivosRecomendacion || "No se especificaron motivos.", 170);
    doc.text(motivosLines, 20, yPosition);
    yPosition += (motivosLines.length * 6) + 10;

    // Información de la reunión
    if (recomendacion.reunion) {
      doc.setFontSize(12);
      doc.text("INFORMACIÓN DE LA REUNIÓN", 20, yPosition);
      yPosition += 10;
      
      doc.setFontSize(10);
      doc.text(`Lugar: ${recomendacion.reunion.lugar}`, 20, yPosition);
      yPosition += 6;
      doc.text(`Fecha: ${new Date(recomendacion.reunion.fecha).toLocaleDateString()}`, 20, yPosition);
      yPosition += 10;
    }

    // Presidente del comité
    if (recomendacion.presidenteComite) {
      doc.setFontSize(12);
      doc.text("PRESIDENTE DEL COMITÉ", 20, yPosition);
      yPosition += 10;
      
      doc.setFontSize(10);
      doc.text(`Nombre: ${recomendacion.presidenteComite.nombreEmpleado}`, 20, yPosition);
      yPosition += 6;
      doc.text(`Puesto: ${recomendacion.presidenteComite.puesto}`, 20, yPosition);
    }

    // Firma
    yPosition = 250;
    doc.line(120, yPosition, 180, yPosition);
    doc.text("Firma del Presidente", 150, yPosition + 10, { align: "center" });

    doc.save(`Recomendacion-${recomendacion.folio}.pdf`);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header del Modal *
        <div className="modal-header">
          <div className="modal-title">
            <FileText size={24} />
            <h2>Recomendación de la Solicitud</h2>
          </div>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Contenido del Modal *
        <div className="modal-body">
          {loading ? (
            <div className="loading-state">
              <Loader2 size={32} className="loading-spinner" />
              <p>Cargando recomendación...</p>
            </div>
          ) : error ? (
            <div className="error-state">
              <XCircle size={32} />
              <p>{error}</p>
              <button className="btn btn-primary" onClick={cargarRecomendaciones}>
                Reintentar
              </button>
            </div>
          ) : recomendaciones.length === 0 ? (
            <div className="empty-state">
              <FileText size={48} />
              <h3>No hay recomendaciones</h3>
              <p>No se encontraron recomendaciones para esta solicitud.</p>
            </div>
          ) : (
            <div className="recomendaciones-list">
              {recomendaciones.map((recomendacion, index) => (
                <div key={recomendacion.id || index} className="recomendacion-card">
                  {/* Header de la recomendación *
                  <div className="recomendacion-header">
                    <div className="recomendacion-info">
                      <div className="recomendacion-folio">
                        <FileText size={16} />
                        <strong>{recomendacion.folio}</strong>
                      </div>
                      <div className="recomendacion-numero">
                        Número: {recomendacion.numeroRecomendacion}
                      </div>
                    </div>
                    <div className="recomendacion-actions">
                      <button
                        className="btn btn-export"
                        onClick={() => generarPDF(recomendacion)}
                        title="Descargar PDF"
                      >
                        <Download size={16} />
                        Descargar
                      </button>
                    </div>
                  </div>

                  {/* Decisión *
                  <div className="recomendacion-decision">
                    <div className={`decision-badge ${recomendacion.seRecomienda ? 'aprobada' : 'rechazada'}`}>
                      {recomendacion.seRecomienda ? (
                        <>
                          <CheckCircle size={16} />
                          SÍ SE RECOMIENDA
                        </>
                      ) : (
                        <>
                          <XCircle size={16} />
                          NO SE RECOMIENDA
                        </>
                      )}
                    </div>
                  </div>

                  {/* Motivos *
                  <div className="recomendacion-section">
                    <h4>
                      <BookOpen size={16} />
                      Motivos de la Recomendación
                    </h4>
                    <div className="motivos-content">
                      {recomendacion.motivosRecomendacion || "No se especificaron motivos."}
                    </div>
                  </div>

                  {/* Información de la Reunión *
                  {recomendacion.reunion && (
                    <div className="recomendacion-section">
                      <h4>
                        <Calendar size={16} />
                        Información de la Reunión
                      </h4>
                      <div className="reunion-info">
                        <div className="info-item">
                          <strong>Lugar:</strong>
                          <span>{recomendacion.reunion.lugar}</span>
                        </div>
                        <div className="info-item">
                          <strong>Fecha:</strong>
                          <span>{new Date(recomendacion.reunion.fecha).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Presidente del Comité *
                  {recomendacion.presidenteComite && (
                    <div className="recomendacion-section">
                      <h4>
                        <User size={16} />
                        Presidente del Comité
                      </h4>
                      <div className="presidente-info">
                        <div className="info-item">
                          <strong>Nombre:</strong>
                          <span>{recomendacion.presidenteComite.nombreEmpleado}</span>
                        </div>
                        <div className="info-item">
                          <strong>Puesto:</strong>
                          <span>{recomendacion.presidenteComite.puesto}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Información de la Solicitud *
                  {recomendacion.solicitud && (
                    <div className="recomendacion-section">
                      <h4>
                        <FileText size={16} />
                        Información de la Solicitud
                      </h4>
                      <div className="solicitud-info">
                        <div className="info-item">
                          <strong>Folio:</strong>
                          <span>{recomendacion.solicitud.folio}</span>
                        </div>
                        <div className="info-item">
                          <strong>Asunto:</strong>
                          <span>{recomendacion.solicitud.asunto}</span>
                        </div>
                        {recomendacion.solicitud.alumno && (
                          <>
                            <div className="info-item">
                              <strong>Alumno:</strong>
                              <span>{recomendacion.solicitud.alumno.nombreAlumno}</span>
                            </div>
                            <div className="info-item">
                              <strong>Matrícula:</strong>
                              <span>{recomendacion.solicitud.alumno.numeroControl}</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Lineamientos (si existen) *
                  {recomendacion.lineamientos && recomendacion.lineamientos.length > 0 && (
                    <div className="recomendacion-section">
                      <h4>
                        <BookOpen size={16} />
                        Lineamientos Aplicados
                      </h4>
                      <div className="lineamientos-list">
                        {recomendacion.lineamientos.map((lineamiento, idx) => (
                          <div key={idx} className="lineamiento-item">
                            <strong>{lineamiento.subCapitulo}:</strong>
                            <span>{lineamiento.descripcion}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer del Modal *
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecomendacionModal;
*/}