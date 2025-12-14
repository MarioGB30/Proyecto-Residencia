import React, { useEffect, useState } from "react";
import {
  crearAlumno,
  obtenerAlumnoPorId,
  actualizarAlumno,
} from "../../service/AlumnoService";
import { listarCarreras } from "../../service/CarreraService";
import { useNavigate, useParams } from "react-router-dom";
import { 
  User, 
  UserPlus, 
  Edit, 
  Save, 
  X, 
  Loader2,
  IdCard,
  Phone,
  Mail,
  Lock,
  GraduationCap,
  BookOpen,
  ArrowLeft,
  AlertCircle,
  CheckCircle2
} from "lucide-react";
import "../../styles/alumno-form.css";
import "../../styles/form1.css";


export const AlumnoComponent = () => {
  const { id } = useParams();
  const esEdicion = Boolean(id);
  const navegar = useNavigate();

  const [formData, setFormData] = useState({
    numeroControl: "",
    nombreAlumno: "",
    semestre: "",
    numeroCelular: "",
    telefonoFijo: "",
    carreraId: "",
    correo: "",
    contrasenia: "",
  });

  const [carreras, setCarreras] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({});

  // Cargar carreras disponibles
  useEffect(() => {
    listarCarreras()
      .then((res) => setCarreras(res.data))
      .catch((err) => console.error("Error cargando carreras:", err));
  }, []);

  // Si es edición, cargar datos del alumno
  useEffect(() => {
    if (esEdicion && id) {
      setLoading(true);
      obtenerAlumnoPorId(id)
        .then((response) => {
          if (response.data) {
            setFormData({
              numeroControl: response.data.numeroControl || "",
              nombreAlumno: response.data.nombreAlumno || "",
              semestre: response.data.semestre || "",
              numeroCelular: response.data.numeroCelular || "",
              telefonoFijo: response.data.telefonoFijo || "",
              carreraId: response.data.carreraId || "",
              correo: response.data.correo || "",
              contrasenia: "",
            });
          }
        })
        .catch((error) => {
          console.error("Error obteniendo alumno:", error);
          alert("Error al cargar el alumno para editar.");
        })
        .finally(() => setLoading(false));
    }
  }, [id, esEdicion]);

  function validaForm() {
    let valid = true;
    const errorsCopy = {};

    if (!formData.numeroControl.trim()) {
      errorsCopy.numeroControl = "El número de control es requerido";
      valid = false;
    }
    if (!formData.nombreAlumno.trim()) {
      errorsCopy.nombreAlumno = "El nombre es requerido";
      valid = false;
    }
    if (!formData.semestre) {
      errorsCopy.semestre = "El semestre es requerido";
      valid = false;
    }
    if (!formData.carreraId) {
      errorsCopy.carreraId = "Debe seleccionar una carrera";
      valid = false;
    }
    if (!formData.correo.trim()) {
      errorsCopy.correo = "El correo es requerido";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.correo)) {
      errorsCopy.correo = "El formato del correo no es válido";
      valid = false;
    }
    if (!esEdicion && !formData.contrasenia.trim()) {
      errorsCopy.contrasenia = "La contraseña es requerida";
      valid = false;
    } else if (!esEdicion && formData.contrasenia.length < 6) {
      errorsCopy.contrasenia = "La contraseña debe tener al menos 6 caracteres";
      valid = false;
    }

    setErrors(errorsCopy);
    return valid;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validaForm()) return;

    setLoading(true);

    const alumnoPayload = {
      numeroControl: formData.numeroControl,
      nombreAlumno: formData.nombreAlumno,
      semestre: parseInt(formData.semestre, 10),
      numeroCelular: formData.numeroCelular,
      telefonoFijo: formData.telefonoFijo,
      carreraId: formData.carreraId,
      correo: formData.correo,
      contrasenia: formData.contrasenia,
    };

    const accionPromise = esEdicion
      ? actualizarAlumno(id, alumnoPayload)
      : crearAlumno(alumnoPayload);

    accionPromise
      .then(() => {
        alert(`Alumno ${esEdicion ? "actualizado" : "creado"} correctamente`);
        navegar("/alumnos");
      })
      .catch((error) => {
        console.error("Error en operación de alumno:", error);
        alert("Error en el servidor o conexión.");
      })
      .finally(() => setLoading(false));
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function handleCancel() {
    if (window.confirm("¿Está seguro de cancelar?")) {
      navegar("/alumnos");
    }
  }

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
          onClick={() => navegar("/alumnos")}
          disabled={loading}
        >
          <ArrowLeft size={20} />
          Volver a Alumnos
        </button>
        <div className="form-header-content">
          <div className="form-icon">
            {esEdicion ? <Edit size={32} /> : <UserPlus size={32} />}
          </div>
          <div className="form-title-section">
            <h1 className="form-main-title">
              {esEdicion ? "Modificar Alumno" : "Nuevo Alumno"}
            </h1>
            <p className="form-subtitle">
              {esEdicion 
                ? "Actualiza la información del alumno en el sistema" 
                : "Registra un nuevo alumno en el sistema académico"}
            </p>
          </div>
        </div>
      </div>

      {/* Formulario */}
      <div className="form-container">
        <div className="form-card">
          <form onSubmit={handleSubmit} className="alumno-form">
            {/* Información Personal */}
            <div className="form-section">
              <div className="section-header">
                <User size={20} />
                <h3>Información Personal</h3>
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">
                    Número de Control <span className="required">*</span>
                  </label>
                  <div className={`input-container ${getFieldStatus('numeroControl')}`}>
                    <IdCard size={18} className="input-icon" />
                    <input
                      type="text"
                      name="numeroControl"
                      className="form-input"
                      value={formData.numeroControl}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={loading}
                      placeholder="Ej: 20210001"
                    />
                    {getFieldStatus('numeroControl') === 'success' && (
                      <CheckCircle2 size={16} className="input-status success" />
                    )}
                    {getFieldStatus('numeroControl') === 'error' && (
                      <AlertCircle size={16} className="input-status error" />
                    )}
                  </div>
                  {errors.numeroControl && (
                    <div className="error-message">
                      <AlertCircle size={14} />
                      {errors.numeroControl}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Nombre Completo <span className="required">*</span>
                  </label>
                  <div className={`input-container ${getFieldStatus('nombreAlumno')}`}>
                    <User size={18} className="input-icon" />
                    <input
                      type="text"
                      name="nombreAlumno"
                      className="form-input"
                      value={formData.nombreAlumno}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={loading}
                      placeholder="Ej: Juan Pérez García"
                    />
                    {getFieldStatus('nombreAlumno') === 'success' && (
                      <CheckCircle2 size={16} className="input-status success" />
                    )}
                    {getFieldStatus('nombreAlumno') === 'error' && (
                      <AlertCircle size={16} className="input-status error" />
                    )}
                  </div>
                  {errors.nombreAlumno && (
                    <div className="error-message">
                      <AlertCircle size={14} />
                      {errors.nombreAlumno}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Información Académica */}
            <div className="form-section">
              <div className="section-header">
                <GraduationCap size={20} />
                <h3>Información Académica</h3>
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">
                    Semestre <span className="required">*</span>
                  </label>
                  <div className={`input-container ${getFieldStatus('semestre')}`}>
                    <BookOpen size={18} className="input-icon" />
                    <input
                      type="number"
                      name="semestre"
                      className="form-input"
                      value={formData.semestre}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={loading}
                      min="1"
                      max="12"
                      placeholder="Ej: 5"
                    />
                    {getFieldStatus('semestre') === 'success' && (
                      <CheckCircle2 size={16} className="input-status success" />
                    )}
                    {getFieldStatus('semestre') === 'error' && (
                      <AlertCircle size={16} className="input-status error" />
                    )}
                  </div>
                  {errors.semestre && (
                    <div className="error-message">
                      <AlertCircle size={14} />
                      {errors.semestre}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Carrera <span className="required">*</span>
                  </label>
                  <div className={`input-container ${getFieldStatus('carreraId')}`}>
                    <GraduationCap size={18} className="input-icon" />
                    <select
                      name="carreraId"
                      className="form-input"
                      value={formData.carreraId}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={loading}
                    >
                      <option value="">Seleccione una carrera</option>
                      {carreras.map((carrera) => (
                        <option key={carrera.idCarrera} value={carrera.idCarrera}>
                          {carrera.nombre}
                        </option>
                      ))}
                    </select>
                    {getFieldStatus('carreraId') === 'success' && (
                      <CheckCircle2 size={16} className="input-status success" />
                    )}
                    {getFieldStatus('carreraId') === 'error' && (
                      <AlertCircle size={16} className="input-status error" />
                    )}
                  </div>
                  {errors.carreraId && (
                    <div className="error-message">
                      <AlertCircle size={14} />
                      {errors.carreraId}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Información de Contacto */}
            <div className="form-section">
              <div className="section-header">
                <Phone size={20} />
                <h3>Información de Contacto</h3>
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Número Celular</label>
                  <div className="input-container">
                    <Phone size={18} className="input-icon" />
                    <input
                      type="text"
                      name="numeroCelular"
                      className="form-input"
                      value={formData.numeroCelular}
                      onChange={handleChange}
                      disabled={loading}
                      placeholder="Ej: 555-123-4567"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Teléfono Fijo</label>
                  <div className="input-container">
                    <Phone size={18} className="input-icon" />
                    <input
                      type="text"
                      name="telefonoFijo"
                      className="form-input"
                      value={formData.telefonoFijo}
                      onChange={handleChange}
                      disabled={loading}
                      placeholder="Ej: 555-987-6543"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Información de Usuario */}
            <div className="form-section">
              <div className="section-header">
                <Mail size={20} />
                <h3>Información de Usuario</h3>
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">
                    Correo Electrónico <span className="required">*</span>
                  </label>
                  <div className={`input-container ${getFieldStatus('correo')}`}>
                    <Mail size={18} className="input-icon" />
                    <input
                      type="email"
                      name="correo"
                      className="form-input"
                      value={formData.correo}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={loading}
                      placeholder="Ej: alumno@institucion.edu"
                    />
                    {getFieldStatus('correo') === 'success' && (
                      <CheckCircle2 size={16} className="input-status success" />
                    )}
                    {getFieldStatus('correo') === 'error' && (
                      <AlertCircle size={16} className="input-status error" />
                    )}
                  </div>
                  {errors.correo && (
                    <div className="error-message">
                      <AlertCircle size={14} />
                      {errors.correo}
                    </div>
                  )}
                </div>

                {!esEdicion && (
                  <div className="form-group">
                    <label className="form-label">
                      Contraseña <span className="required">*</span>
                    </label>
                    <div className={`input-container ${getFieldStatus('contrasenia')}`}>
                      <Lock size={18} className="input-icon" />
                      <input
                        type="password"
                        name="contrasenia"
                        className="form-input"
                        value={formData.contrasenia}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={loading}
                        placeholder="Mínimo 6 caracteres"
                      />
                      {getFieldStatus('contrasenia') === 'success' && (
                        <CheckCircle2 size={16} className="input-status success" />
                      )}
                      {getFieldStatus('contrasenia') === 'error' && (
                        <AlertCircle size={16} className="input-status error" />
                      )}
                    </div>
                    {errors.contrasenia && (
                      <div className="error-message">
                        <AlertCircle size={14} />
                        {errors.contrasenia}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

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
                    {esEdicion ? "Actualizando..." : "Guardando..."}
                  </>
                ) : (
                  <>
                    {esEdicion ? <Save size={18} /> : <UserPlus size={18} />}
                    {esEdicion ? "Actualizar Alumno" : "Guardar Alumno"}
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
                <strong>Nota importante:</strong> Los campos marcados con <span className="required">*</span> son obligatorios.
                Asegúrese de que toda la información proporcionada sea correcta y actualizada.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumnoComponent;









/*
import React, { useEffect, useState } from "react";
import {
  crearAlumno,
  obtenerAlumnoPorId,
  actualizarAlumno,
} from "../../service/AlumnoService";
import { listarCarreras } from "../../service/CarreraService";
import { useNavigate, useParams } from "react-router-dom";
import "../../styles/form.css";
import "../../styles/colors.css";

export const AlumnoComponent = () => {
  const { id } = useParams();
  const esEdicion = Boolean(id);
  const navegar = useNavigate();

  const [formData, setFormData] = useState({
    numeroControl: "",
    nombreAlumno: "",
    semestre: "",
    numeroCelular: "",
    telefonoFijo: "",
    carreraId: "",
    correo: "",
    contrasenia: "",
  });

  const [carreras, setCarreras] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Cargar carreras disponibles
  useEffect(() => {
    listarCarreras()
      .then((res) => setCarreras(res.data))
      .catch((err) => console.error("Error cargando carreras:", err));
  }, []);

  // Si es edición, cargar datos del alumno
  useEffect(() => {
    if (esEdicion && id) {
      setLoading(true);
      obtenerAlumnoPorId(id)
        .then((response) => {
          if (response.data) {
            setFormData({
              numeroControl: response.data.numeroControl || "",
              nombreAlumno: response.data.nombreAlumno || "",
              semestre: response.data.semestre || "",
              numeroCelular: response.data.numeroCelular || "",
              telefonoFijo: response.data.telefonoFijo || "",
              //carreraId: response.data.carrera?.idCarrera || "",
              carreraId: response.data.carreraId || "",  // 👈 directo desde la API
              //correo: response.data.usuario?.correo || "",
              correo: response.data.correo || "",
              contrasenia: "", // no precargar
            });
          }
        })
        .catch((error) => {
          console.error("Error obteniendo alumno:", error);
          alert("Error al cargar el alumno para editar.");
        })
        .finally(() => setLoading(false));
    }
  }, [id, esEdicion]);

  function validaForm() {
    let valid = true;
    const errorsCopy = {};

    if (!formData.numeroControl.trim()) {
      errorsCopy.numeroControl = "El número de control es requerido";
      valid = false;
    }
    if (!formData.nombreAlumno.trim()) {
      errorsCopy.nombreAlumno = "El nombre es requerido";
      valid = false;
    }
    if (!formData.semestre) {
      errorsCopy.semestre = "El semestre es requerido";
      valid = false;
    }
    if (!formData.carreraId) {
      errorsCopy.carreraId = "Debe seleccionar una carrera";
      valid = false;
    }
    if (!formData.correo.trim()) {
      errorsCopy.correo = "El correo es requerido";
      valid = false;
    }
    if (!esEdicion && !formData.contrasenia.trim()) {
      errorsCopy.contrasenia = "La contraseña es requerida";
      valid = false;
    }

    setErrors(errorsCopy);
    return valid;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validaForm()) return;

    setLoading(true);

    const alumnoPayload = {
      numeroControl: formData.numeroControl,
      nombreAlumno: formData.nombreAlumno,
      semestre: parseInt(formData.semestre, 10),
      numeroCelular: formData.numeroCelular,
      telefonoFijo: formData.telefonoFijo,
      carreraId: formData.carreraId,
      correo: formData.correo,
      contrasenia: formData.contrasenia,
    };

    const accionPromise = esEdicion
      ? actualizarAlumno(id, alumnoPayload)
      : crearAlumno(alumnoPayload);

    accionPromise
      .then(() => {
        alert(`Alumno ${esEdicion ? "actualizado" : "creado"} correctamente`);
        navegar("/alumnos");
      })
      .catch((error) => {
        console.error("Error en operación de alumno:", error);
        alert("Error en el servidor o conexión.");
      })
      .finally(() => setLoading(false));
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleCancel() {
    if (window.confirm("¿Está seguro de cancelar?")) {
      navegar("/alumnos");
    }
  }

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">
          <i className={`bx ${esEdicion ? "bxs-edit" : "bxs-user-plus"}`}></i>
          {esEdicion ? "Modificar Alumno" : "Agregar Nuevo Alumno"}
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Número de control *
          <div className="form-group">
            <label className="form-label">Número de control *</label>
            <input
              type="text"
              name="numeroControl"
              className={`form-input ${errors.numeroControl ? "input-error" : ""}`}
              value={formData.numeroControl}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.numeroControl && <div className="error-message">{errors.numeroControl}</div>}
          </div>

          {/* Nombre *
          <div className="form-group">
            <label className="form-label">Nombre completo *</label>
            <input
              type="text"
              name="nombreAlumno"
              className={`form-input ${errors.nombreAlumno ? "input-error" : ""}`}
              value={formData.nombreAlumno}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.nombreAlumno && <div className="error-message">{errors.nombreAlumno}</div>}
          </div>

          {/* Semestre *
          <div className="form-group">
            <label className="form-label">Semestre *</label>
            <input
              type="number"
              name="semestre"
              className={`form-input ${errors.semestre ? "input-error" : ""}`}
              value={formData.semestre}
              onChange={handleChange}
              disabled={loading}
              min="1"
            />
            {errors.semestre && <div className="error-message">{errors.semestre}</div>}
          </div>

          {/* Celular *
          <div className="form-group">
            <label className="form-label">Celular</label>
            <input
              type="text"
              name="numeroCelular"
              className="form-input"
              value={formData.numeroCelular}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          {/* Teléfono fijo *
          <div className="form-group">
            <label className="form-label">Teléfono fijo</label>
            <input
              type="text"
              name="telefonoFijo"
              className="form-input"
              value={formData.telefonoFijo}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          {/* Carrera con Select *
          <div className="form-group">
            <label className="form-label">Carrera *</label>
            <select
              name="carreraId"
              className={`form-input ${errors.carreraId ? "input-error" : ""}`}
              value={formData.carreraId}
              onChange={handleChange}
              disabled={loading}
            >
              <option value="">Seleccione una carrera</option>
              {carreras.map((carrera) => (
                <option key={carrera.idCarrera} value={carrera.idCarrera}>
                  {carrera.nombre}
                </option>
              ))}
            </select>
            {errors.carreraId && <div className="error-message">{errors.carreraId}</div>}
          </div>

          {/* Usuario - Correo *
          <div className="form-group">
            <label className="form-label">Correo *</label>
            <input
              type="email"
              name="correo"
              className={`form-input ${errors.correo ? "input-error" : ""}`}
              value={formData.correo}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.correo && <div className="error-message">{errors.correo}</div>}
          </div>

          {/* Usuario - Contraseña *
          {!esEdicion && (
            <div className="form-group">
              <label className="form-label">Contraseña *</label>
              <input
                type="password"
                name="contrasenia"
                className={`form-input ${errors.contrasenia ? "input-error" : ""}`}
                value={formData.contrasenia}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.contrasenia && <div className="error-message">{errors.contrasenia}</div>}
            </div>
          )}

          <div className="form-actions">
            <button type="button" className="form-btn btn-cancel" onClick={handleCancel} disabled={loading}>
              <i className="bx bx-x"></i> Cancelar
            </button>
            <button type="submit" className="form-btn btn-submit" disabled={loading}>
              {loading ? (
                <>
                  <i className="bx bx-loader-alt bx-spin"></i>
                  {esEdicion ? "Actualizando..." : "Guardando..."}
                </>
              ) : (
                <>
                  <i className={`bx ${esEdicion ? "bx-save" : "bx-plus-circle"}`}></i>
                  {esEdicion ? "Actualizar Alumno" : "Guardar Alumno"}
                </>
              )}
            </button>
          </div>
        </form>
        <div className="form-info">
          <p><strong>Nota:</strong> Los campos marcados con * son obligatorios.</p>
          
        </div>
      </div>
    </div>
  );
};

export default AlumnoComponent;
*/



/*
import React, { useState, useEffect } from 'react';
import { crearAlumno, obtenerAlumnoPorId, actualizarAlumno } from '../../service/AlumnoService';
import { useNavigate, useParams } from 'react-router-dom';
//import '../styles/Form.css';
import "../../styles/tables.css";
import "../../styles/colors.css";

const AlumnoComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [alumno, setAlumno] = useState({
    numeroControl: '',
    nombreAlumno: '',
    semestre: '',
    numeroCelular: '',
    telefonoFijo: '',
    carreraId: '',
    correo: '',
    contrasenia: ''
  });

  useEffect(() => {
    if (id) {
      obtenerAlumnoPorId(id).then((res) => setAlumno(res.data));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAlumno({ ...alumno, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await actualizarAlumno(id, alumno);
      } else {
        await crearAlumno(alumno);
      }
      navigate('/alumnos');
    } catch (error) {
      console.error('Error al guardar alumno:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{id ? 'Editar Alumno' : 'Agregar Alumno'}</h2>
      <form onSubmit={handleSubmit}>
        <label>Número de Control</label>
        <input
          type="text"
          name="numeroControl"
          value={alumno.numeroControl}
          onChange={handleChange}
          required
        />

        <label>Nombre Completo</label>
        <input
          type="text"
          name="nombreAlumno"
          value={alumno.nombreAlumno}
          onChange={handleChange}
          required
        />

        <label>Semestre</label>
        <input
          type="number"
          name="semestre"
          value={alumno.semestre}
          onChange={handleChange}
          required
        />

        <label>Celular</label>
        <input
          type="text"
          name="numeroCelular"
          value={alumno.numeroCelular}
          onChange={handleChange}
        />

        <label>Teléfono Fijo</label>
        <input
          type="text"
          name="telefonoFijo"
          value={alumno.telefonoFijo}
          onChange={handleChange}
        />

        <label>ID Carrera</label>
        <input
          type="number"
          name="carreraId"
          value={alumno.carreraId}
          onChange={handleChange}
          required
        />

        <label>Correo</label>
        <input
          type="email"
          name="correo"
          value={alumno.correo}
          onChange={handleChange}
          required
        />

        {!id && (
          <>
            <label>Contraseña</label>
            <input
              type="password"
              name="contrasenia"
              value={alumno.contrasenia}
              onChange={handleChange}
              required
            />
          </>
        )}

        <div className="form-buttons">
          <button type="submit" className="btn btn-success">
            {id ? 'Actualizar' : 'Guardar'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/alumnos')}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default AlumnoComponent;
*/
