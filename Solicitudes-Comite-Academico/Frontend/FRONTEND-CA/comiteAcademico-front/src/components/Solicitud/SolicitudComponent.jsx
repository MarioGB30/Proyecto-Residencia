import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  crearSolicitud,
  actualizarSolicitud,
  obtenerSolicitudPorId,
} from "../../service/SolicitudService";
import { listarAlumnos } from "../../service/AlumnoService";
import { 
  FileText, 
  Edit, 
  Save, 
  X, 
  Loader2,
  User,
  BookOpen,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  Mail,
  GraduationCap,
  Calendar,
  FileCheck
} from "lucide-react";
import "../../styles/form1.css";
import "../../styles/solicitud-form.css";

export const SolicitudComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const esEdicion = Boolean(id);

  const [solicitud, setSolicitud] = useState({
    folio: "",
    asunto: "",
    descripcion_sol: "",
    motivosAcademicos: "",
    motivosPersonales: "",
    otrosMotivos: "",
    estadoSol: "PENDIENTE",
    alumno: { idAlumno: "" },
  });

  const [alumnos, setAlumnos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    cargarAlumnos();
    if (id) {
      cargarSolicitud(id);
    } else {
      // Generar folio automático para nuevas solicitudes
      generarFolioAutomatico();
    }
  }, [id]);

  const cargarAlumnos = async () => {
    try {
      const response = await listarAlumnos();
      setAlumnos(response.data || []);
    } catch (error) {
      console.error("Error al cargar alumnos:", error);
      alert("No se pudieron cargar los alumnos");
    }
  };

  const cargarSolicitud = async (id) => {
    setLoading(true);
    try {
      const resp = await obtenerSolicitudPorId(id);
      const datos = resp.data;
      setSolicitud({
        folio: datos.folio || "",
        asunto: datos.asunto || "",
        descripcion_sol: datos.descripcion_sol || "",
        motivosAcademicos: datos.motivosAcademicos || "",
        motivosPersonales: datos.motivosPersonales || "",
        otrosMotivos: datos.otrosMotivos || "",
        estadoSol: datos.estadoSol || "PENDIENTE",
        alumno: { idAlumno: datos.alumno?.idAlumno || "" },
      });
    } catch (error) {
      console.error("Error al cargar la solicitud:", error);
      alert("No se pudo cargar la solicitud");
      navigate("/solicitudes");
    } finally {
      setLoading(false);
    }
  };

  const generarFolioAutomatico = () => {
    const fecha = new Date();
    const año = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    const folio = `SOL-${año}${mes}${dia}-${random}`;
    setSolicitud(prev => ({ ...prev, folio }));
  };

  const validarFormulario = () => {
    const nuevosErrores = {};
    
    if (!solicitud.folio.trim()) {
      nuevosErrores.folio = "El folio es requerido";
    }
    if (!solicitud.asunto.trim()) {
      nuevosErrores.asunto = "El asunto es requerido";
    }
    if (!solicitud.descripcion_sol.trim()) {
      nuevosErrores.descripcion_sol = "La descripción es requerida";
    }
    if (!solicitud.alumno.idAlumno) {
      nuevosErrores.alumno = "Debe seleccionar un alumno";
    }

    setErrors(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === "alumnoId") {
      setSolicitud({ 
        ...solicitud, 
        alumno: { idAlumno: value } 
      });
    } else {
      setSolicitud({ ...solicitud, [name]: value });
    }
    
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validarFormulario()) {
      return;
    }

    try {
      setLoading(true);
      if (esEdicion) {
        await actualizarSolicitud(id, solicitud);
        alert("✅ Solicitud actualizada correctamente");
      } else {
        await crearSolicitud(solicitud);
        alert("✅ Solicitud creada correctamente");
      }
      navigate("/solicitudes");
    } catch (error) {
      console.error("Error al guardar la solicitud:", error);
      alert("❌ Hubo un error al guardar la solicitud");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (window.confirm("¿Está seguro de que desea cancelar? Los cambios no guardados se perderán.")) {
      navigate("/solicitudes");
    }
  };

  const getFieldStatus = (fieldName) => {
    if (!touched[fieldName]) return '';
    return errors[fieldName] ? 'error' : 'success';
  };

  return (
    <div className="form-page-container">
      {/* Header del formulario */}
      <div className="form-header">
        <button 
          className="btn-back"
          onClick={() => navigate("/solicitudes")}
          disabled={loading}
        >
          <ArrowLeft size={20} />
          Volver a Solicitudes
        </button>
        <div className="form-header-content">
          <div className="form-icon">
            {esEdicion ? <Edit size={32} /> : <FileText size={32} />}
          </div>
          <div className="form-title-section">
            <h1 className="form-main-title">
              {esEdicion ? "Modificar Solicitud" : "Nueva Solicitud"}
            </h1>
            <p className="form-subtitle">
              {esEdicion 
                ? "Actualiza la información de la solicitud" 
                : "Registra una nueva solicitud en el sistema académico"}
            </p>
          </div>
        </div>
      </div>

      {/* Formulario */}
      <div className="form-container">
        <div className="form-card solicitud-form-card">
          <form onSubmit={handleSubmit} className="solicitud-form">
            {/* Información Básica */}
            <div className="form-section">
              <div className="section-header">
                <FileText size={20} />
                <h3>Información Básica</h3>
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">
                    Folio <span className="required">*</span>
                  </label>
                  <div className={`input-container ${getFieldStatus('folio')}`}>
                    <FileText size={18} className="input-icon" />
                    <input
                      type="text"
                      name="folio"
                      value={solicitud.folio}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={loading}
                      className="form-input"
                      placeholder="Ej: SOL-2024-001"
                    />
                    {getFieldStatus('folio') === 'success' && (
                      <CheckCircle2 size={16} className="input-status success" />
                    )}
                    {getFieldStatus('folio') === 'error' && (
                      <AlertCircle size={16} className="input-status error" />
                    )}
                  </div>
                  {errors.folio && (
                    <div className="error-message">
                      <AlertCircle size={14} />
                      {errors.folio}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Alumno <span className="required">*</span>
                  </label>
                  <div className={`input-container ${getFieldStatus('alumno')}`}>
                    <User size={18} className="input-icon" />
                    <select
                      name="alumnoId"
                      value={solicitud.alumno.idAlumno}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={loading || esEdicion}
                      className="form-input"
                    >
                      <option value="">Seleccione un alumno</option>
                      {alumnos.map((alumno) => (
                        <option key={alumno.idAlumno} value={alumno.idAlumno}>
                          {alumno.nombreAlumno} - {alumno.numeroControl} 
                          {alumno.carrera?.nombre ? ` - ${alumno.carrera.nombre}` : ''}
                        </option>
                      ))}
                    </select>
                    {getFieldStatus('alumno') === 'success' && (
                      <CheckCircle2 size={16} className="input-status success" />
                    )}
                    {getFieldStatus('alumno') === 'error' && (
                      <AlertCircle size={16} className="input-status error" />
                    )}
                  </div>
                  {errors.alumno && (
                    <div className="error-message">
                      <AlertCircle size={14} />
                      {errors.alumno}
                    </div>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Asunto <span className="required">*</span>
                </label>
                <div className={`input-container ${getFieldStatus('asunto')}`}>
                  <BookOpen size={18} className="input-icon" />
                  <input
                    type="text"
                    name="asunto"
                    value={solicitud.asunto}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={loading}
                    className="form-input"
                    placeholder="Ej: Solicitud de materia extra"
                  />
                  {getFieldStatus('asunto') === 'success' && (
                    <CheckCircle2 size={16} className="input-status success" />
                  )}
                  {getFieldStatus('asunto') === 'error' && (
                    <AlertCircle size={16} className="input-status error" />
                  )}
                </div>
                {errors.asunto && (
                  <div className="error-message">
                    <AlertCircle size={14} />
                    {errors.asunto}
                  </div>
                )}
              </div>
            </div>

            {/* Descripción de la Solicitud */}
            <div className="form-section">
              <div className="section-header">
                <FileText size={20} />
                <h3>Descripción de la Solicitud</h3>
              </div>
              <div className="form-group">
                <label className="form-label">
                  Descripción Detallada <span className="required">*</span>
                </label>
                <div className={`input-container textarea-container ${getFieldStatus('descripcion_sol')}`}>
                  <FileText size={18} className="input-icon" />
                  <textarea
                    name="descripcion_sol"
                    value={solicitud.descripcion_sol}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={loading}
                    className="form-textarea"
                    placeholder="Describa detalladamente lo que solicita el alumno..."
                    rows="4"
                  />
                  {getFieldStatus('descripcion_sol') === 'success' && (
                    <CheckCircle2 size={16} className="input-status success" />
                  )}
                  {getFieldStatus('descripcion_sol') === 'error' && (
                    <AlertCircle size={16} className="input-status error" />
                  )}
                </div>
                {errors.descripcion_sol && (
                  <div className="error-message">
                    <AlertCircle size={14} />
                    {errors.descripcion_sol}
                  </div>
                )}
              </div>
            </div>

            {/* Motivos de la Solicitud */}
            <div className="form-section">
              <div className="section-header">
                <AlertCircle size={20} />
                <h3>Motivos de la Solicitud</h3>
              </div>
              
              <div className="form-group">
                <label className="form-label">Motivos Académicos</label>
                <div className="input-container textarea-container">
                  <GraduationCap size={18} className="input-icon" />
                  <textarea
                    name="motivosAcademicos"
                    value={solicitud.motivosAcademicos}
                    onChange={handleChange}
                    disabled={loading}
                    className="form-textarea"
                    placeholder="Describa los motivos académicos relacionados con la solicitud..."
                    rows="3"
                  />
                </div>
                <div className="field-help">
                  Ej: Necesidad de adelantar materias, problemas con el plan de estudios, etc.
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Motivos Personales</label>
                <div className="input-container textarea-container">
                  <User size={18} className="input-icon" />
                  <textarea
                    name="motivosPersonales"
                    value={solicitud.motivosPersonales}
                    onChange={handleChange}
                    disabled={loading}
                    className="form-textarea"
                    placeholder="Describa los motivos personales del alumno..."
                    rows="3"
                  />
                </div>
                <div className="field-help">
                  Ej: Situación familiar, económica, de salud, etc.
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Otros Motivos</label>
                <div className="input-container textarea-container">
                  <FileText size={18} className="input-icon" />
                  <textarea
                    name="otrosMotivos"
                    value={solicitud.otrosMotivos}
                    onChange={handleChange}
                    disabled={loading}
                    className="form-textarea"
                    placeholder="Describa cualquier otro motivo relevante..."
                    rows="3"
                  />
                </div>
                <div className="field-help">
                  Incluya aquí cualquier información adicional que considere importante.
                </div>
              </div>
            </div>

            {/* Estado de la Solicitud */}
            {esEdicion && (
              <div className="form-section">
                <div className="section-header">
                  <FileCheck size={20} />
                  <h3>Estado de la Solicitud</h3>
                </div>
                <div className="form-group">
                  <label className="form-label">Estado Actual</label>
                  <div className="input-container">
                    <FileCheck size={18} className="input-icon" />
                    <select
                      name="estadoSol"
                      value={solicitud.estadoSol}
                      onChange={handleChange}
                      disabled={loading}
                      className="form-input"
                    >
                      <option value="PENDIENTE">🟡 PENDIENTE</option>
                      <option value="APROBADA">🟢 APROBADA</option>
                      <option value="RECHAZADA">🔴 RECHAZADA</option>
                    </select>
                  </div>
                  <div className="field-help">
                    Seleccione el estado actual de la solicitud según el proceso de revisión.
                  </div>
                </div>
              </div>
            )}

            {/* Acciones del Formulario */}
            <div className="form-actions">
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={handleCancel}
                disabled={loading}
              >
                <X size={18} />
                Cancelar
              </button>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="loading-spinner" />
                    {esEdicion ? "Actualizando..." : "Creando..."}
                  </>
                ) : (
                  <>
                    {esEdicion ? <Save size={18} /> : <FileText size={18} />}
                    {esEdicion ? "Actualizar Solicitud" : "Crear Solicitud"}
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Información adicional */}
          <div className="form-info">
            <div className="info-card">
              <AlertCircle size={20} />
              <div>
                <strong>Información importante:</strong> Los campos marcados con <span className="required">*</span> son obligatorios.
                Asegúrese de que toda la información proporcionada sea verídica y completa para un proceso de revisión eficiente.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolicitudComponent;

/*
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  crearSolicitud,
  actualizarSolicitud,
  obtenerSolicitudPorId,
} from "../../service/SolicitudService";

import "../../styles/form1.css";
import "../../styles/colors.css";

export const SolicitudComponent = () => {
  const { id } = useParams(); // Si hay id, es edición
  const navigate = useNavigate();

  const [solicitud, setSolicitud] = useState({
    folio: "",
    asunto: "",
    descripcion_sol: "",
    motivosAcademicos: "", // Nuevo campo
    motivosPersonales: "", // Nuevo campo
    otrosMotivos: "",      // Nuevo campo
    estadoSol: "PENDIENTE",
    alumno: { idAlumno: "" }, // Alumno seleccionado
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      cargarSolicitud(id);
    }
  }, [id]);

  const cargarSolicitud = async (id) => {
    setLoading(true);
    try {
      const resp = await obtenerSolicitudPorId(id);
      setSolicitud(resp.data);
    } catch (error) {
      console.error("Error al cargar la solicitud:", error);
      alert("No se pudo cargar la solicitud");
      navigate("/solicitudes");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSolicitud({ ...solicitud, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      if (id) {
        await actualizarSolicitud(id, solicitud);
        alert("Solicitud actualizada correctamente");
      } else {
        await crearSolicitud(solicitud);
        alert("Solicitud creada correctamente");
      }
      navigate("/solicitudes");
    } catch (error) {
      console.error("Error al guardar la solicitud:", error);
      alert("Hubo un error al guardar la solicitud");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">{id ? "Editar Solicitud" : "Nueva Solicitud"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Folio</label>
            <input
              type="text"
              name="folio"
              value={solicitud.folio}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Asunto</label>
            <input
              type="text"
              name="asunto"
              value={solicitud.asunto}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Descripción</label>
            <textarea
              name="descripcion_sol"
              value={solicitud.descripcion_sol}
              onChange={handleChange}
              className="form-textarea"
              required
            />
          </div>

          {/* Nuevos campos para motivos *
          <div className="form-group">
            <label className="form-label">Motivos Académicos</label>
            <textarea
              name="motivosAcademicos"
              value={solicitud.motivosAcademicos}
              onChange={handleChange}
              className="form-textarea"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Motivos Personales</label>
            <textarea
              name="motivosPersonales"
              value={solicitud.motivosPersonales}
              onChange={handleChange}
              className="form-textarea"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Otros Motivos</label>
            <textarea
              name="otrosMotivos"
              value={solicitud.otrosMotivos}
              onChange={handleChange}
              className="form-textarea"
            />
          </div>
          {/* Fin de los nuevos campos *

          <div className="form-group">
            <label className="form-label">Estado</label>
            <select
              name="estadoSol"
              value={solicitud.estadoSol}
              onChange={handleChange}
              className="form-select"
            >
              <option value="PENDIENTE">PENDIENTE</option>
              <option value="APROBADA">APROBADA</option>
              <option value="RECHAZADA">RECHAZADA</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="form-btn btn-submit" disabled={loading}>
              {loading ? "Guardando..." : id ? "Actualizar" : "Crear"}
            </button>
            <button
              type="button"
              className="form-btn btn-cancel"
              onClick={() => navigate("/solicitudes")}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SolicitudComponent;
*/







