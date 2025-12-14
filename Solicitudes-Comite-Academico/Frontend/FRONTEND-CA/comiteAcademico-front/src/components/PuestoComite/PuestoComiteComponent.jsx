// src/components/puesto/PuestoComiteComponent.jsx
import React, { useEffect, useState } from "react";
import {
  crearPuestoComite,
  obtenerPuestoComitePorId,
  actualizarPuestoComite,
} from "../../service/PuestoComiteService";
import { useNavigate, useParams } from "react-router-dom";
import "../../styles/form.css";
import "../../styles/colors.css";

export const PuestoComiteComponent = () => {
  const { id } = useParams();
  const esEdicion = Boolean(id);
  const navegar = useNavigate();

  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
  });

  const [errors, setErrors] = useState({
    nombre: "",
    descripcion: "",
  });

  const [loading, setLoading] = useState(false);

  // Carga en modo edición
  useEffect(() => {
    setFormData({ nombre: "", descripcion: "" });
    setErrors({ nombre: "", descripcion: "" });

    if (esEdicion && id) {
      setLoading(true);
      obtenerPuestoComitePorId(id)
        .then((response) => {
          if (response.data) {
            setFormData({
              nombre: response.data.nombre || "",
              descripcion: response.data.descripcion || "",
            });
          }
        })
        .catch((error) => {
          console.error("Error obteniendo puesto:", error);
          alert("Error al cargar el puesto de comité para editar.");
        })
        .finally(() => setLoading(false));
    }
  }, [id, esEdicion]);

  function validaForm() {
    let valid = true;
    const e = { nombre: "", descripcion: "" };

    const nombre = formData.nombre.trim();
    const descripcion = (formData.descripcion || "").trim();

    if (!nombre) {
      e.nombre = "El nombre del puesto es requerido";
      valid = false;
    } else if (nombre.length < 2) {
      e.nombre = "El nombre debe tener al menos 2 caracteres";
      valid = false;
    } else if (nombre.length > 100) {
      e.nombre = "El nombre no debe exceder 100 caracteres";
      valid = false;
    }

    if (descripcion.length > 250) {
      e.descripcion = "La descripción no debe exceder 250 caracteres";
      valid = false;
    }

    setErrors(e);
    return valid;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validaForm()) return;

    setLoading(true);

    // Normalizar payload
    const payload = {
      nombre: formData.nombre.trim(),
      descripcion: (formData.descripcion || "").trim(),
    };

    const accion = esEdicion
      ? actualizarPuestoComite(id, payload)
      : crearPuestoComite(payload);

    accion
      .then(() => {
        alert(
          `Puesto de comité ${esEdicion ? "actualizado" : "creado"} correctamente`
        );
        navegar("/puestos-comite");
      })
      .catch((error) => {
        console.error(
          `Error ${esEdicion ? "actualizando" : "creando"} puesto:`,
          error
        );

        if (error.response) {
          const status = error.response.status;
          if (status === 400) {
            alert("Error en los datos enviados. Verifique la información.");
          } else if (status === 404) {
            alert("El puesto no fue encontrado.");
          } else if (status === 409) {
            // Conflicto por nombre único (si lo manejas en el backend)
            alert("Ya existe un puesto con ese nombre.");
          } else {
            alert(`Error del servidor: ${status}`);
          }
        } else if (error.request) {
          alert(
            "Error de conexión. Verifique que el servidor esté funcionando (http://localhost:8080)."
          );
        } else {
          alert(`Error: ${error.message}`);
        }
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
    if (
      window.confirm(
        "¿Está seguro de que desea cancelar? Los cambios no guardados se perderán."
      )
    ) {
      navegar("/empleados");
    }
  }

  if (loading && esEdicion) {
    return (
      <div className="form-container">
        <div className="form-card">
          <div className="loading-state">
            <i className="bx bx-loader-alt bx-spin"></i>
            Cargando datos del puesto de comité...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">
          <i className={`bx ${esEdicion ? "bxs-edit" : "bxs-briefcase"}`}></i>
          {esEdicion ? "Modificar Puesto de Comité" : "Agregar Puesto de Comité"}
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Nombre */}
          <div className="form-group">
            <label className="form-label">
              <i className="bx bxs-id-card"></i>
              Nombre del Puesto *
            </label>
            <input
              type="text"
              name="nombre"
              className={`form-input ${errors.nombre ? "input-error" : ""}`}
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ej: Presidente del Comité"
              disabled={loading}
              maxLength="100"
              autoFocus
            />
            {errors.nombre && (
              <div className="error-message">
                <i className="bx bx-error-circle"></i>
                {errors.nombre}
              </div>
            )}
            <div className="form-hint">Máximo 100 caracteres</div>
          </div>

          {/* Descripción */}
          <div className="form-group">
            <label className="form-label">
              <i className="bx bxs-comment-detail"></i>
              Descripción (opcional)
            </label>
            <textarea
              name="descripcion"
              className={`form-input ${errors.descripcion ? "input-error" : ""}`}
              value={formData.descripcion}
              onChange={handleChange}
              placeholder="Breve descripción del puesto, funciones o alcance"
              disabled={loading}
              rows={4}
              maxLength="250"
            />
            {errors.descripcion && (
              <div className="error-message">
                <i className="bx bx-error-circle"></i>
                {errors.descripcion}
              </div>
            )}
            <div className="form-hint">Máximo 250 caracteres</div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="form-btn btn-cancel"
              onClick={handleCancel}
              disabled={loading}
            >
              <i className="bx bx-x"></i> Cancelar
            </button>
            <button
              type="submit"
              className="form-btn btn-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <i className="bx bx-loader-alt bx-spin"></i>
                  {esEdicion ? "Actualizando..." : "Guardando..."}
                </>
              ) : (
                <>
                  <i className={`bx ${esEdicion ? "bx-save" : "bx-plus-circle"}`}></i>
                  {esEdicion ? "Actualizar Puesto" : "Guardar Puesto"}
                </>
              )}
            </button>
          </div>
        </form>

        <div className="form-info">
          <p>
            <strong>Nota:</strong> Los campos marcados con * son obligatorios.
          </p>
          <p>El nombre del puesto debe ser único en el sistema.</p>
        </div>
      </div>
    </div>
  );
};

export default PuestoComiteComponent;
