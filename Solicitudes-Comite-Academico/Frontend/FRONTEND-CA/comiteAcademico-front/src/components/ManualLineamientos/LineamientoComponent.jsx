import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  crearLineamiento,
  actualizarLineamiento,
  obtenerLineamientoPorId,
} from "../../service/LineamientoService";
import { obtenerTodasCategorias } from "../../service/CategoriaLineamientoService";
import "../../styles/form.css";

export const LineamientoComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [lineamiento, setLineamiento] = useState({
    subCapitulo: "",
    descripcion: "",
    categoriaLineamiento: { id: "" },
  });

  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    cargarCategorias();
    if (id) {
      cargarLineamiento(id);
    }
  }, [id]);

  const cargarCategorias = async () => {
    try {
      const resp = await obtenerTodasCategorias();
      setCategorias(resp.data || []);
    } catch (error) {
      console.error("Error al cargar categorías:", error);
    }
  };

  const cargarLineamiento = async (id) => {
    setLoading(true);
    try {
      const resp = await obtenerLineamientoPorId(id);
      setLineamiento(resp.data);
    } catch (error) {
      console.error("Error al cargar lineamiento:", error);
      alert("No se pudo cargar el lineamiento");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "categoriaLineamiento") {
      setLineamiento({ ...lineamiento, categoriaLineamiento: { id: value } });
    } else {
      setLineamiento({ ...lineamiento, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) {
        await actualizarLineamiento(id, lineamiento);
        alert("Lineamiento actualizado correctamente");
      } else {
        await crearLineamiento(lineamiento);
        alert("Lineamiento creado correctamente");
      }
      navigate("/lineamientos");
    } catch (error) {
      console.error("Error al guardar el lineamiento:", error);
      alert("Hubo un error al guardar el lineamiento");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">
          {id ? "Editar Lineamiento" : "Nuevo Lineamiento"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Sub Capítulo</label>
            <input
              type="text"
              name="subCapitulo"
              className="form-input"
              value={lineamiento.subCapitulo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Descripción</label>
            <textarea
              name="descripcion"
              className="form-input"
              rows="4"
              value={lineamiento.descripcion}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label className="form-label">Categoría</label>
            <select
              name="categoriaLineamiento"
              className="form-input"
              value={lineamiento.categoriaLineamiento?.id || ""}
              onChange={handleChange}
              required
            >
              <option value="">Seleccione una categoría</option>
              {categorias.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.numCapitulo} - {cat.nombreCapitulo}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="form-btn btn-cancel"
              onClick={() => navigate("/lineamientos")}
              disabled={loading}
            >
              <i className="bx bx-x"></i> Cancelar
            </button>
            <button type="submit" className="form-btn btn-submit" disabled={loading}>
              {loading ? (
                <>
                  <i className="bx bx-loader-alt bx-spin"></i>
                  {id ? "Actualizando..." : "Guardando..."}
                </>
              ) : (
                <>
                  <i className={`bx ${id ? "bx-save" : "bx-plus-circle"}`}></i>
                  {id ? "Actualizar Lineamiento" : "Crear Lineamiento"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LineamientoComponent;
