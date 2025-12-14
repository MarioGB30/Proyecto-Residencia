import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  crearLibro,
  actualizarLibro,
  obtenerLibroPorId,
} from "../../service/LibroService";
import "../../styles/form.css";

export const LibroComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [libro, setLibro] = useState({
    anio: "",
    nombreLibro: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      cargarLibro(id);
    }
  }, [id]);

  const cargarLibro = async (id) => {
    setLoading(true);
    try {
      const resp = await obtenerLibroPorId(id);
      setLibro({
        anio: resp.data.anio,
        nombreLibro: resp.data.nombreLibro,
      });
    } catch (error) {
      console.error("Error al cargar libro:", error);
      alert("No se pudo cargar el libro");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setLibro({ ...libro, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (id) {
        await actualizarLibro(id, libro);
        alert("Libro actualizado correctamente");
      } else {
        await crearLibro(libro);
        alert("Libro creado correctamente");
      }
      navigate("/libros");
    } catch (error) {
      console.error("Error al guardar el libro:", error);
      alert("Hubo un error al guardar el libro");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">
          {id ? "Editar Libro" : "Nuevo Libro"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Año</label>
            <input
              type="text"
              name="anio"
              className="form-input"
              value={libro.anio}
              onChange={handleChange}
              required
              placeholder="Ej: 2025"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Nombre del Libro</label>
            <input
              type="text"
              name="nombreLibro"
              className="form-input"
              value={libro.nombreLibro}
              onChange={handleChange}
              required
              placeholder="Ej: Libro de Actas"
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={() => navigate("/libros")}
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

export default LibroComponent;
