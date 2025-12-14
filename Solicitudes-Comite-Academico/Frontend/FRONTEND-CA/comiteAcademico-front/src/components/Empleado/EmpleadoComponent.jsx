import React, { useEffect, useState } from "react";
import {
  crearEmpleado,
  obtenerEmpleadoPorId,
  actualizarEmpleado,
} from "../../service/EmpleadoService";
import { listarPuestosComite } from "../../service/PuestoComiteService";
import { useNavigate, useParams } from "react-router-dom";
import "../../styles/form.css";
import "../../styles/colors.css";

export const EmpleadoComponent = () => {
  const { id } = useParams();
  const esEdicion = Boolean(id);
  const navegar = useNavigate();

  const [formData, setFormData] = useState({
    claveEmpleado: "",
    nombreEmpleado: "",
    numeroCelular: "",
    telefonoFijo: "",
    correo: "",
    contrasenia: "",
    puestoId: "",
  });

  const [puestos, setPuestos] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Cargar puestos disponibles
  useEffect(() => {
    listarPuestosComite()
      .then((res) => setPuestos(res.data))
      .catch((err) => console.error("Error cargando puestos:", err));
  }, []);

  // Si es edición, cargar datos del empleado
  useEffect(() => {
    if (esEdicion && id) {
      setLoading(true);
      obtenerEmpleadoPorId(id)
        .then((response) => {
          if (response.data) {
            setFormData({
              claveEmpleado: response.data.claveEmpleado || "",
              nombreEmpleado: response.data.nombreEmpleado || "",
              numeroCelular: response.data.numeroCelular || "",
              telefonoFijo: response.data.telefonoFijo || "",
              correo: response.data.correo || "",
              contrasenia: "", // no precargar
              puestoId: response.data.puestos?.[0]?.idPuesto || "", // 👈 toma el primero si existe
            });
          }
        })
        .catch((error) => {
          console.error("Error obteniendo empleado:", error);
          alert("Error al cargar el empleado para editar.");
        })
        .finally(() => setLoading(false));
    }
  }, [id, esEdicion]);

  function validaForm() {
    let valid = true;
    const errorsCopy = {};

    if (!formData.claveEmpleado.trim()) {
      errorsCopy.claveEmpleado = "La clave es requerida";
      valid = false;
    }
    if (!formData.nombreEmpleado.trim()) {
      errorsCopy.nombreEmpleado = "El nombre es requerido";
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
    if (!formData.puestoId) {
      errorsCopy.puestoId = "Debe asignar un puesto de comité";
      valid = false;
    }

    setErrors(errorsCopy);
    return valid;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validaForm()) return;

    setLoading(true);

    const empleadoPayload = {
      claveEmpleado: formData.claveEmpleado,
      nombreEmpleado: formData.nombreEmpleado,
      numeroCelular: formData.numeroCelular,
      telefonoFijo: formData.telefonoFijo,
      correo: formData.correo,
      contrasenia: formData.contrasenia,
      puestoId: formData.puestoId,
    };

    const accionPromise = esEdicion
      ? actualizarEmpleado(id, empleadoPayload)
      : crearEmpleado(empleadoPayload);

    accionPromise
      .then(() => {
        alert(`Empleado ${esEdicion ? "actualizado" : "creado"} correctamente`);
        navegar("/empleados");
      })
      .catch((error) => {
        console.error("Error en operación de empleado:", error);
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
      navegar("/empleados");
    }
  }


  // 👇 Nuevo: navegar al formulario de creación de puesto
  function irACrearPuesto() {
    navegar("/puestos-comite/nuevo");
  }

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">
          <i className={`bx ${esEdicion ? "bxs-edit" : "bxs-user-plus"}`}></i>
          {esEdicion ? "Modificar Empleado" : "Agregar Nuevo Empleado"}
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Clave */}
          <div className="form-group">
            <label className="form-label">Clave *</label>
            <input
              type="text"
              name="claveEmpleado"
              className={`form-input ${errors.claveEmpleado ? "input-error" : ""}`}
              value={formData.claveEmpleado}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.claveEmpleado && <div className="error-message">{errors.claveEmpleado}</div>}
          </div>

          {/* Nombre */}
          <div className="form-group">
            <label className="form-label">Nombre completo *</label>
            <input
              type="text"
              name="nombreEmpleado"
              className={`form-input ${errors.nombreEmpleado ? "input-error" : ""}`}
              value={formData.nombreEmpleado}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.nombreEmpleado && <div className="error-message">{errors.nombreEmpleado}</div>}
          </div>

          {/* Celular */}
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

          {/* Teléfono fijo */}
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

          {/* Correo */}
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

          {/* Contraseña */}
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

          {/* Puesto */}
          <div className="form-group">
            <label className="form-label">Puesto Comité *</label>
            <select
              name="puestoId"
              className={`form-input ${errors.puestoId ? "input-error" : ""}`}
              value={formData.puestoId}
              onChange={handleChange}
              disabled={loading}
            >
              <option value="">Seleccione un puesto</option>
              {puestos.map((p) => (
                <option key={p.idPuesto} value={p.idPuesto}>
                  {p.nombre}
                </option>
              ))}
            </select>
            {errors.puestoId && <div className="error-message">{errors.puestoId}</div>}

            <div style={{ marginTop: "0.75rem" }}>
              <button
                type="button"
                className="form-btn btn-cancel"
                onClick={irACrearPuesto}
                disabled={loading}
                title="Crear un nuevo puesto de comité"
              >
                <i className="bx bx-plus"></i> Crear nuevo puesto
              </button>
            </div>

          </div>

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
                  {esEdicion ? "Actualizar Empleado" : "Guardar Empleado"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmpleadoComponent;
