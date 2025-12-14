import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { obtenerSolicitudesPorAlumno } from "../../service/SolicitudService";
import { obtenerAlumnoPorId } from "../../service/AlumnoService";
import { jsPDF } from "jspdf";
import "../../styles/tables1.css";

export const AlumnoSolicitudesComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [alumno, setAlumno] = useState(null);
  const [solicitudes, setSolicitudes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, [id]);

  async function cargarDatos() {
    setLoading(true);
    try {
      const alumnoResp = await obtenerAlumnoPorId(id);
      setAlumno(alumnoResp.data);

      const solicitudesResp = await obtenerSolicitudesPorAlumno(id);
      setSolicitudes(solicitudesResp.data || []);
    } catch (error) {
      console.error("Error al cargar datos:", error);
      alert("No se pudieron cargar los datos del alumno.");
    } finally {
      setLoading(false);
    }
  }

  const imprimirPDF = (solicitud) => {
    const alumnoParaPDF = solicitud.alumno || alumno; 
    
    if (!alumnoParaPDF) return; 

    const doc = new jsPDF();

    // Encabezado institucional
    doc.setFontSize(10);
    doc.text("Instituto Tecnológico de Chilpancingo", 105, 15, { align: "center" });
    doc.text("División de Estudios Profesionales", 105, 20, { align: "center" });
    doc.line(10, 25, 200, 25);

    // Fecha
    const fecha = new Date(solicitud.fecha_creacion).toLocaleDateString();
    doc.setFontSize(12);
    doc.text(`Chilpancingo de los Bravo, Gro., a ${fecha}`, 14, 40);

    // Asunto
    doc.setFontSize(12);
    doc.text("Asunto:", 14, 50);
    doc.text(solicitud.asunto, 35, 50);

    // Dirigido
    doc.setFontSize(12);
    doc.text("ALDO OLIVAR HERRERA", 14, 65);
    doc.text("JEFE DE LA DIVISIÓN DE ESTUDIOS PROFESIONALES", 14, 72);
    doc.text("INSTITUTO TECNOLÓGICO DE CHILPANCINGO", 14, 79);
    doc.text("P R E S E N T E", 14, 86);

    // Cuerpo del texto
    doc.setFontSize(12);
    const cuerpo = `El que suscribe C. ${alumnoParaPDF.nombreAlumno}, estudiante del ${alumnoParaPDF.semestre} semestre, de la carrera ${alumnoParaPDF.carrera?.nombreCarrera || "N/A"} con número de control ${alumnoParaPDF.numeroControl}, solicito de la manera más atenta ${solicitud.descripcion_sol}.`;
    doc.text(doc.splitTextToSize(cuerpo, 180), 14, 100);

    // Motivos
    doc.text("Por los siguientes motivos:", 14, 130);
    let yPosMotivos = 138;
    if (solicitud.motivosAcademicos) {
      doc.text("Académicos:", 14, yPosMotivos);
      doc.text(doc.splitTextToSize(solicitud.motivosAcademicos, 180), 45, yPosMotivos);
      yPosMotivos += doc.splitTextToSize(solicitud.motivosAcademicos, 180).length * 7;
    }
    if (solicitud.motivosPersonales) {
      doc.text("Personales:", 14, yPosMotivos);
      doc.text(doc.splitTextToSize(solicitud.motivosPersonales, 180), 45, yPosMotivos);
      yPosMotivos += doc.splitTextToSize(solicitud.motivosPersonales, 180).length * 7;
    }
    if (solicitud.otrosMotivos) {
      doc.text("Otros:", 14, yPosMotivos);
      doc.text(doc.splitTextToSize(solicitud.otrosMotivos, 180), 45, yPosMotivos);
      yPosMotivos += doc.splitTextToSize(solicitud.otrosMotivos, 180).length * 7;
    }

    // Contacto
    doc.text("___________________________________", 14, 180);
    doc.text("Número de Celular", 14, 185);
    doc.text(alumnoParaPDF.numeroCelular || "S/N", 14, 190);

    doc.text("___________________________________", 80, 180);
    doc.text("Teléfono de Casa", 80, 185);
    doc.text(alumnoParaPDF.telefonoFijo || "S/N", 80, 190);

    doc.text("___________________________________", 150, 180);
    doc.text("Correo", 150, 185);
    doc.text(alumnoParaPDF.correo || "S/N", 150, 190);

    // Firma
    doc.text("ATENTAMENTE", 105, 220, { align: "center" });
    doc.text("_______________________________", 105, 235, { align: "center" });
    doc.text(alumnoParaPDF.nombreAlumno, 105, 243, { align: "center" });

    // Guardar PDF
    doc.save(`SolicitudComiteAcademico-${solicitud.folio}-${alumnoParaPDF.numeroControl}.pdf`);
  };

  if (loading) return <p>Cargando datos...</p>;

  return (
    <div className="details-container">
      <button className="btn-back" onClick={() => navigate("/alumnos")}>
        <i className="bx bx-arrow-back"></i> Regresar
      </button>

      {alumno && (
        <div className="alumno-profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              <i className="bx bxs-user-circle"></i>
            </div>
            <div className="profile-info">
              <h1 className="profile-name">{alumno.nombreAlumno}</h1>
              <div className="profile-badges">
                <span className="badge badge-primary">
                  <i className="bx bx-id-card"></i> {alumno.numeroControl}
                </span>
                <span className="badge badge-secondary">
                  <i className="bx bx-calendar"></i> {alumno.semestre}° Semestre
                </span>
                {alumno.carrera?.nombreCarrera && (
                  <span className="badge badge-accent">
                    <i className="bx bx-book"></i> {alumno.carrera.nombreCarrera}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="profile-details">
            <div className="detail-section">
              <h3>
                <i className="bx bx-phone"></i> Información de Contacto
              </h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Celular:</span>
                  <span className="detail-value">
                    {alumno.numeroCelular || (
                      <span className="text-muted">No especificado</span>
                    )}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Teléfono fijo:</span>
                  <span className="detail-value">
                    {alumno.telefonoFijo || (
                      <span className="text-muted">No especificado</span>
                    )}
                  </span>
                </div>
                <div className="detail-item full-width">
                  <span className="detail-label">Correo electrónico:</span>
                  <span className="detail-value">
                    {alumno.correo || (
                      <span className="text-muted">No especificado</span>
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="stats-section">
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="bx bx-file"></i>
                </div>
                <div className="stat-content">
                  <span className="stat-number">{solicitudes.length}</span>
                  <span className="stat-label">Total Solicitudes</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon status-success">
                  <i className="bx bx-check-circle"></i>
                </div>
                <div className="stat-content">
                  <span className="stat-number">
                    {solicitudes.filter(s => s.estadoSol === "APROBADA").length}
                  </span>
                  <span className="stat-label">Aprobadas</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon status-pending">
                  <i className="bx bx-time"></i>
                </div>
                <div className="stat-content">
                  <span className="stat-number">
                    {solicitudes.filter(s => s.estadoSol === "PENDIENTE").length}
                  </span>
                  <span className="stat-label">Pendientes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="data-table-container">
        <h3>
          <i className="bx bx-list-ul"></i> Historial de Solicitudes
        </h3>
        {solicitudes.length === 0 ? (
          <div className="empty-state">
            <i className="bx bx-file-blank"></i>
            <p>No hay solicitudes registradas</p>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Folio</th>
                <th>Asunto</th>
                <th>Descripción</th>
                <th>Estado</th>
                <th>Fecha Creación</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {solicitudes.map((sol) => (
                <tr key={sol.id}>
                  <td>#{sol.id}</td>
                  <td>{sol.folio}</td>
                  <td>{sol.asunto}</td>
                  <td>{sol.descripcion_sol}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        sol.estadoSol === "APROBADA"
                          ? "status-success"
                          : sol.estadoSol === "RECHAZADA"
                          ? "status-danger"
                          : "status-pending"
                      }`}
                    >
                      {sol.estadoSol}
                    </span>
                  </td>
                  <td>{new Date(sol.fecha_creacion).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="action-btn btn-export"
                      onClick={() => imprimirPDF(sol)}
                    >
                      <i className="bx bx-printer"></i> Imprimir PDF
                    </button>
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

export default AlumnoSolicitudesComponent;




/*
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { obtenerSolicitudesPorAlumno } from "../../service/SolicitudService";
import { obtenerAlumnoPorId } from "../../service/AlumnoService";
import { jsPDF } from "jspdf";
import "../../styles/tables.css";

export const AlumnoSolicitudesComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [alumno, setAlumno] = useState(null);
  const [solicitudes, setSolicitudes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, [id]);

  async function cargarDatos() {
    setLoading(true);
    try {
      // Es importante cargar el alumno con todos sus detalles directamente
      // Aquí estamos usando obtenerAlumnoPorId, que debería traer la carrera
      const alumnoResp = await obtenerAlumnoPorId(id);
      setAlumno(alumnoResp.data);

      const solicitudesResp = await obtenerSolicitudesPorAlumno(id);
      setSolicitudes(solicitudesResp.data || []);
    } catch (error) {
      console.error("Error al cargar datos:", error);
      alert("No se pudieron cargar los datos del alumno.");
    } finally {
      setLoading(false);
    }
  }

 const imprimirPDF = (solicitud) => {
    // Si la solicitud tiene un alumno anidado, usa ese alumno.
    // Si no, recurre al alumno del estado (que esperamos tenga la carrera completa).
    const alumnoParaPDF = solicitud.alumno || alumno; 
    
    // Si por alguna razón no hay alumno, incluso el del estado, salimos.
    if (!alumnoParaPDF) return; 

    const doc = new jsPDF();

    // Encabezado institucional
    doc.setFontSize(10);
    doc.text("Instituto Tecnológico de Chilpancingo", 105, 15, { align: "center" });
    doc.text("División de Estudios Profesionales", 105, 20, { align: "center" });
    doc.line(10, 25, 200, 25);

    // Fecha
    const fecha = new Date(solicitud.fecha_creacion).toLocaleDateString();
    doc.setFontSize(12);
    doc.text(`Chilpancingo de los Bravo, Gro., a ${fecha}`, 14, 40);

    // Asunto
    doc.setFontSize(12);
    doc.text("Asunto:", 14, 50);
    doc.text(solicitud.asunto, 35, 50);

    // Dirigido
    doc.setFontSize(12);
    doc.text("ALDO OLIVAR HERRERA", 14, 65);
    doc.text("JEFE DE LA DIVISIÓN DE ESTUDIOS PROFESIONALES", 14, 72);
    doc.text("INSTITUTO TECNOLÓGICO DE CHILPANCINGO", 14, 79);
    doc.text("P R E S E N T E", 14, 86);

    // Cuerpo del texto
    doc.setFontSize(12);
    // ¡Aquí usamos alumnoParaPDF!
    const cuerpo = `El que suscribe C. ${alumnoParaPDF.nombreAlumno}, estudiante del ${alumnoParaPDF.semestre} semestre, de la carrera ${alumnoParaPDF.carrera?.nombreCarrera || "N/A"} con número de control ${alumnoParaPDF.numeroControl}, solicito de la manera más atenta ${solicitud.descripcion_sol}.`;
    doc.text(doc.splitTextToSize(cuerpo, 180), 14, 100);

    // Motivos
    doc.text("Por los siguientes motivos:", 14, 130);
    let yPosMotivos = 138;
    if (solicitud.motivosAcademicos) {
      doc.text("Académicos:", 14, yPosMotivos);
      doc.text(doc.splitTextToSize(solicitud.motivosAcademicos, 180), 45, yPosMotivos);
      yPosMotivos += doc.splitTextToSize(solicitud.motivosAcademicos, 180).length * 7;
    }
    if (solicitud.motivosPersonales) {
      doc.text("Personales:", 14, yPosMotivos);
      doc.text(doc.splitTextToSize(solicitud.motivosPersonales, 180), 45, yPosMotivos);
      yPosMotivos += doc.splitTextToSize(solicitud.motivosPersonales, 180).length * 7;
    }
    if (solicitud.otrosMotivos) {
      doc.text("Otros:", 14, yPosMotivos);
      doc.text(doc.splitTextToSize(solicitud.otrosMotivos, 180), 45, yPosMotivos);
      yPosMotivos += doc.splitTextToSize(solicitud.otrosMotivos, 180).length * 7;
    }


    // Contacto
    doc.text("___________________________________", 14, 180);
    doc.text("Número de Celular", 14, 185);
    doc.text(alumnoParaPDF.numeroCelular || "S/N", 14, 190); // ¡Usamos alumnoParaPDF!

    doc.text("___________________________________", 80, 180);
    doc.text("Teléfono de Casa", 80, 185);
    doc.text(alumnoParaPDF.telefonoFijo || "S/N", 80, 190); // ¡Usamos alumnoParaPDF!

    doc.text("___________________________________", 150, 180);
    doc.text("Correo", 150, 185);
    doc.text(alumnoParaPDF.correo || "S/N", 150, 190); // ¡Usamos alumnoParaPDF!

    // Firma
    doc.text("ATENTAMENTE", 105, 220, { align: "center" });
    doc.text("_______________________________", 105, 235, { align: "center" });
    doc.text(alumnoParaPDF.nombreAlumno, 105, 243, { align: "center" }); // ¡Usamos alumnoParaPDF!

    // Guardar PDF
    doc.save(`SolicitudComiteAcademico-${solicitud.folio}-${alumnoParaPDF.numeroControl}.pdf`);
  };


  if (loading) return <p>Cargando datos...</p>;

  return (
    <div className="details-container">
      <button className="btn-back" onClick={() => navigate("/alumnos")}>
        <i className="bx bx-arrow-back"></i> Regresar
      </button>

      {alumno && (
        <div className="alumno-card">
          <div className="alumno-header">
            <i className="bx bxs-user-circle alumno-icon"></i>
            <h2>{alumno.nombreAlumno}</h2>
          </div>
          <div className="alumno-grid">
            <div className="alumno-field">
              <strong>Matrícula:</strong>
              <span>{alumno.numeroControl}</span>
            </div>
            <div className="alumno-field">
              <strong>Semestre:</strong>
              <span>{alumno.semestre}</span>
            </div>
            <div className="alumno-field">
              <strong>Carrera:</strong>
              <span>{alumno.carrera?.nombreCarrera || "N/A"}</span>
            </div>
            <div className="alumno-field">
              <strong>Celular:</strong>
              <span>{alumno.numeroCelular || "N/A"}</span>
            </div>
            <div className="alumno-field">
              <strong>Correo:</strong>
              <span>{alumno.correo || "N/A"}</span>
            </div>
          </div>
        </div>
      )}

      <div className="solicitudes-container">
        <h3>Solicitudes del Alumno</h3>
        {solicitudes.length === 0 ? (
          <div className="empty-state">
            <i className="bx bx-file-blank"></i>
            <p>No hay solicitudes registradas</p>
          </div>
        ) : (
          solicitudes.map((sol) => (
            <div key={sol.id} className="solicitud-card">
              <div
                className="solicitud-header"
                onClick={() =>
                  setSolicitudes((prev) =>
                    prev.map((s) =>
                      s.id === sol.id ? { ...s, expanded: !s.expanded } : s
                    )
                  )
                }
              >
                <div>
                  <strong>Folio:</strong> {sol.folio}
                </div>
                <div>
                  <strong>Asunto:</strong> {sol.asunto}
                </div>
                <div>
                  <span
                    className={`status-badge ${sol.estadoSol === "APROBADA"
                        ? "status-success"
                        : sol.estadoSol === "RECHAZADA"
                          ? "status-danger"
                          : "status-pending"
                      }`}
                  >
                    {sol.estadoSol}
                  </span>
                </div>
                <div className="expand-icon">
                  <i className={`bx ${sol.expanded ? "bx-chevron-up" : "bx-chevron-down"}`}></i>
                </div>
              </div>

              {sol.expanded && (
                <div className="solicitud-body">
                  <p>
                    <strong>Descripción:</strong> {sol.descripcion_sol}
                  </p>
                  <p>
                    <strong>Fecha Creación:</strong>{" "}
                    {new Date(sol.fecha_creacion).toLocaleDateString()}
                  </p>
                  <button
                    className="action-btn btn-export"
                    onClick={() => imprimirPDF(sol)}
                  >
                    <i className="bx bx-printer"></i> Imprimir PDF
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>


    </div>
  );
};

export default AlumnoSolicitudesComponent;
*/