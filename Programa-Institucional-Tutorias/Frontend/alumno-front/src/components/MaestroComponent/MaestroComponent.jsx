import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  obtenerEspecialidades,
  crearMaestro,
  obtenerMaestroPorId,
  actualizarMaestro
} from "../../services/MaestroService";
import { createUser } from "../../services/UserService";
import "./MaestroComponent.css";

export const MaestroComponent = () => {
  const { id } = useParams();
  const esEdicion = Boolean(id);
  const navegar = useNavigate();

  const [formData, setFormData] = useState({
    claveMaestro: "",
    nombre: "",
    apellidoPaterno: "",
    apellidoMaterno: "",
    especialidadId: "",
    esTutor: false,
    sexo: "",
    rfc: "",
    crearUsuario: false,
    username: "",
    password: "",
    confirmarPassword: ""
  });

  const [especialidades, setEspecialidades] = useState([]);
  const [errors, setErrors] = useState({
    claveMaestro: "",
    nombre: "",
    especialidadId: "",
    apellidoPaterno: "",
    apellidoMaterno: "",
    sexo: "",
    rfc: "",
    username: "",
    password: "",
    confirmarPassword: ""
  });

  // Cargar especialidades
  useEffect(() => {
    obtenerEspecialidades()
      .then((response) => setEspecialidades(response.data || []))
      .catch((error) =>
        console.error("Error obteniendo especialidades:", error)
      );
  }, []);

  // Cargar datos si es edición
  useEffect(() => {
    if (esEdicion && id) {
      obtenerMaestroPorId(id)
        .then((response) => {
          const maestro = response.data;
            setFormData({
                claveMaestro: maestro.claveMaestro || "",
                nombre: maestro.nombre || "",
                apellidoPaterno: maestro.apellidoPaterno || "",
                apellidoMaterno: maestro.apellidoMaterno || "",
                sexo: maestro.sexo || "",
                rfc: maestro.rfc || "",
                especialidadId: maestro.idEspecialidad ? maestro.idEspecialidad.toString() : "",
                esTutor: maestro.esTutor || false
            });


        })
        .catch((error) => {
          console.error("Error obteniendo maestro:", error);
          alert("Error al cargar el maestro para editar.");
        });
    }
  }, [id, esEdicion]);

  // Manejador de cambio genérico
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: type === "checkbox" ? checked : value
    }));

    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
    }
  }

  // Validación del formulario
  function validaForm() {
    let valid = true;
    const errorsCopy = {
      claveMaestro: "",
      nombre: "",
      especialidadId: "",
      apellidoPaterno: "",
      apellidoMaterno: "",
      sexo: "",
      rfc: "",
      username: "",
      password: "",
      confirmarPassword: ""
    };

    if (!formData.claveMaestro.trim()) {
      errorsCopy.claveMaestro = "La clave es requerida";
      valid = false;
    }

    if (!formData.nombre.trim()) {
      errorsCopy.nombre = "El nombre es requerido";
      valid = false;
    }

    if (!formData.especialidadId) {
      errorsCopy.especialidadId = "Seleccione una especialidad";
      valid = false;
    }

    if (!formData.sexo) {
      errorsCopy.sexo = "Seleccione el sexo";
      valid = false;
    }

    if (!formData.rfc.trim()) {
      errorsCopy.rfc = "El RFC es requerido";
      valid = false;
    } else {
      // Validación básica de formato RFC
      const rfcRegex = /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/i;
      if (!rfcRegex.test(formData.rfc.trim())) {
        errorsCopy.rfc = "Formato de RFC inválido";
        valid = false;
      }
    }

    // Validaciones de usuario si se va a crear
    if (formData.crearUsuario) {
      if (!formData.username.trim()) {
        errorsCopy.username = "El usuario es requerido";
        valid = false;
      }

      if (!formData.password.trim()) {
        errorsCopy.password = "La contraseña es requerida";
        valid = false;
      } else if (formData.password.length < 6) {
        errorsCopy.password = "La contraseña debe tener al menos 6 caracteres";
        valid = false;
      }

      if (formData.password !== formData.confirmarPassword) {
        errorsCopy.confirmarPassword = "Las contraseñas no coinciden";
        valid = false;
      }
    }

    setErrors(errorsCopy);
    return valid;
  }

  // Guardar o actualizar
  function saveMaestro(e) {
    e.preventDefault();
    if (!validaForm()) return;

    const maestroToSend = {
      claveMaestro: formData.claveMaestro,
      nombre: formData.nombre,
      apellidoPaterno: formData.apellidoPaterno,
      apellidoMaterno: formData.apellidoMaterno,
      sexo: formData.sexo,
      rfc: formData.rfc,
      idEspecialidad: parseInt(formData.especialidadId) || null,
      esTutor: formData.esTutor
    };

    const accionPromise = esEdicion
      ? actualizarMaestro(id, maestroToSend)
      : crearMaestro(maestroToSend);

    accionPromise
      .then(async (maestroResponse) => {
        // Si se debe crear usuario, hacerlo después y luego ligar el maestro
        if (formData.crearUsuario && !esEdicion) {
          const rol = formData.esTutor ? "TUTOR" : "MAESTRO";
          const userData = {
            username: formData.username,
            password: formData.password,
            role: rol
          };

          // Crear usuario
          const userRes = await createUser(userData);
          const userIdCreated = userRes?.data?.id || userRes?.data?.userId || userRes?.data?.idUser;
          const maestroIdCreated = maestroResponse?.data?.idMaestro || maestroResponse?.data?.id || maestroResponse?.data?.maestroId;

          // Si tenemos IDs, actualizar maestro para ligarlo al usuario
          if (maestroIdCreated && userIdCreated) {
            const maestroConUsuario = {
              ...maestroResponse?.data,
              ...maestroToSend,
              idMaestro: maestroIdCreated,
              user: { id: userIdCreated },
              idUser: userIdCreated
            };
            await actualizarMaestro(maestroIdCreated, maestroConUsuario);
          }
        }
        return maestroResponse;
      })
      .then(() => {
        alert(`Maestro ${esEdicion ? "actualizado" : "creado"} correctamente${formData.crearUsuario && !esEdicion ? " con usuario" : ""}`);
        navegar("/Maestros");
      })
      .catch((error) => {
        console.error(
          `Error ${esEdicion ? "actualizando" : "creando"} maestro:`,
          error
        );
        let errorMessage = `Error al ${
          esEdicion ? "actualizar" : "crear"
        } el maestro.`;
        if (error.response?.data?.message) {
          errorMessage += `\nDetalle: ${error.response.data.message}`;
        } else if (error.message) {
          errorMessage += `\nDetalle: ${error.message}`;
        }
        alert(errorMessage);
      });
  }

  function handleCancel() {
    navegar("/Maestros");
  }

  return (
    <div className="maestro-form-container">
      <div className="form-card">
        <h2 className="form-title">
          <i className={`bx ${esEdicion ? "bxs-edit-alt" : "bxs-user-plus"}`}></i>
          {esEdicion ? "Modificar Maestro" : "Agregar Nuevo Maestro"}
        </h2>

        <form onSubmit={saveMaestro}>
          {/* Clave Maestro */}
          <div className="form-group">
            <label className="form-label">
              <i className="bx bxs-key"></i> Clave Maestro
            </label>
            <input
              type="text"
              name="claveMaestro"
              className={`form-input ${
                errors.claveMaestro ? "input-error" : ""
              }`}
              value={formData.claveMaestro}
              onChange={handleChange}
              placeholder="Clave única del maestro"
              maxLength={10}
            />
            {errors.claveMaestro && (
              <div className="error-message">{errors.claveMaestro}</div>
            )}
          </div>

          {/* Nombre */}
          <div className="form-group">
            <label className="form-label">
              <i className="bx bxs-user"></i> Nombre Completo
            </label>
            <input
              type="text"
              name="nombre"
              className={`form-input ${errors.nombre ? "input-error" : ""}`}
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Nombre(s) del maestro"
            />
            {errors.nombre && (
              <div className="error-message">{errors.nombre}</div>
            )}
          </div>

          {/* Sexo */}
          <div className="form-group">
            <label className="form-label">
              <i className="bx bx-male-female"></i> Sexo
            </label>
            <select
              name="sexo"
              className={`form-select ${errors.sexo ? "input-error" : ""}`}
              value={formData.sexo}
              onChange={handleChange}
            >
              <option value="">-- Seleccione --</option>
              <option value="MASCULINO">Masculino</option>
              <option value="FEMENINO">Femenino</option>
            </select>
            {errors.sexo && (
              <div className="error-message">{errors.sexo}</div>
            )}
          </div>

          {/* RFC */}
          <div className="form-group">
            <label className="form-label">
              <i className="bx bxs-id-card"></i> RFC
            </label>
            <input
              type="text"
              name="rfc"
              className={`form-input ${errors.rfc ? "input-error" : ""}`}
              value={formData.rfc}
              onChange={handleChange}
              placeholder="Ejemplo: GUBM800101HDFXXX00"
              maxLength={13}
            />
            {errors.rfc && <div className="error-message">{errors.rfc}</div>}
          </div>

          {/* Especialidad */}
          <div className="form-group">
            <label className="form-label">
              <i className="bx bxs-award"></i> Especialidad
            </label>
            <select
              name="especialidadId"
              className={`form-select ${
                errors.especialidadId ? "input-error" : ""
              }`}
              value={formData.especialidadId}
              onChange={handleChange}
            >
              <option value="" disabled>
                -- Seleccione una especialidad --
              </option>
              {especialidades.map((esp) => (
                <option key={esp.idEspecialidad} value={esp.idEspecialidad}>
                  {esp.nombre}
                </option>
              ))}
            </select>
            {errors.especialidadId && (
              <div className="error-message">{errors.especialidadId}</div>
            )}
          </div>

          {/* Es Tutor */}
          <div className="form-group tutor-toggle-group">
            <label className="form-label" style={{ marginBottom: 0 }}>
              <i className="bx bxs-check-shield"></i> ¿Es Tutor?
            </label>
            <label className="switch-container">
              <input
                type="checkbox"
                name="esTutor"
                checked={formData.esTutor}
                onChange={handleChange}
              />
              <span className="slider"></span>
            </label>
          </div>

          {/* Crear Usuario - Solo en modo creación */}
          {!esEdicion && (
            <>
              <hr style={{ margin: "20px 0", borderColor: "#ddd" }} />
              <div className="form-group tutor-toggle-group">
                <label className="form-label" style={{ marginBottom: 0 }}>
                  <i className="bx bxs-user-plus"></i> ¿Crear Usuario?
                </label>
                <label className="switch-container">
                  <input
                    type="checkbox"
                    name="crearUsuario"
                    checked={formData.crearUsuario}
                    onChange={handleChange}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              {/* Campos de usuario si se marca crear usuario */}
              {formData.crearUsuario && (
                <>
                  <div className="form-group">
                    <label className="form-label">
                      <i className="bx bxs-user"></i> Usuario
                    </label>
                    <input
                      type="text"
                      name="username"
                      className={`form-input ${
                        errors.username ? "input-error" : ""
                      }`}
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="Nombre de usuario único"
                    />
                    {errors.username && (
                      <div className="error-message">{errors.username}</div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <i className="bx bxs-lock"></i> Contraseña
                    </label>
                    <input
                      type="password"
                      name="password"
                      className={`form-input ${
                        errors.password ? "input-error" : ""
                      }`}
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Contraseña segura"
                    />
                    {errors.password && (
                      <div className="error-message">{errors.password}</div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <i className="bx bxs-lock"></i> Confirmar Contraseña
                    </label>
                    <input
                      type="password"
                      name="confirmarPassword"
                      className={`form-input ${
                        errors.confirmarPassword ? "input-error" : ""
                      }`}
                      value={formData.confirmarPassword}
                      onChange={handleChange}
                      placeholder="Repita la contraseña"
                    />
                    {errors.confirmarPassword && (
                      <div className="error-message">{errors.confirmarPassword}</div>
                    )}
                  </div>

                  <div className="form-group" style={{ backgroundColor: "#f5f5f5", padding: "12px", borderRadius: "6px", fontSize: "13px" }}>
                    <i className="bx bxs-info-circle"></i>
                    <strong> Rol automático:</strong> {formData.esTutor ? "TUTOR" : "MAESTRO"}
                  </div>
                </>
              )}
            </>
          )}

          {/* Botones */}
          <div className="form-actions">
            <button
              type="button"
              className="form-btn btn-cancel"
              onClick={handleCancel}
            >
              <i className="bx bx-x"></i> Cancelar
            </button>
            <button type="submit" className="form-btn btn-submit">
              <i className={`bx ${esEdicion ? "bx-save" : "bx-plus-circle"}`}></i>
              {esEdicion ? "Actualizar Maestro" : "Guardar Maestro"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MaestroComponent;
