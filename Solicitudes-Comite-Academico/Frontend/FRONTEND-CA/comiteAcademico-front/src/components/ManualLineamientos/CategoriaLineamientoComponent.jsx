import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  crearCategoria,
  actualizarCategoria,
  obtenerCategoriaPorId,
} from "../../service/CategoriaLineamientoService";
import "../../styles/form.css";

export const CategoriaLineamientoComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categoria, setCategoria] = useState({
    numCapitulo: "",
    nombreCapitulo: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      cargarCategoria(id);
    }
  }, [id]);

  const cargarCategoria = async (id) => {
    setLoading(true);
    try {
      const resp = await obtenerCategoriaPorId(id);
      setCategoria(resp.data);
    } catch (error) {
      console.error("Error al cargar categoría:", error);
      alert("No se pudo cargar la categoría");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCategoria({ ...categoria, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) {
        await actualizarCategoria(id, categoria);
        alert("Categoría actualizada correctamente");
      } else {
        await crearCategoria(categoria);
        alert("Categoría creada correctamente");
      }
      navigate("/categorias-lineamientos");
    } catch (error) {
      console.error("Error al guardar la categoría:", error);
      alert("Hubo un error al guardar la categoría");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">
          {id ? "Editar Categoría de Lineamiento" : "Nueva Categoría de Lineamiento"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Número de Capítulo</label>
            <input
              type="text"
              name="numCapitulo"
              className="form-input"
              value={categoria.numCapitulo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Nombre del Capítulo</label>
            <input
              type="text"
              name="nombreCapitulo"
              className="form-input"
              value={categoria.nombreCapitulo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={() => navigate("/categorias-lineamientos")}
            >
              Cancelar
            </button>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Guardando..." : id ? "Actualizar" : "Crear"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CategoriaLineamientoComponent;
