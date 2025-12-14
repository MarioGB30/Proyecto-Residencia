import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  crearReunion,
  actualizarReunion,
  obtenerReunionPorId,
} from "../../service/ReunionService";
import "../../styles/form.css";

export const ReunionComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [reunion, setReunion] = useState({
    fecha: "",
    lugar: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      cargarReunion(id);
    }
  }, [id]);

  const cargarReunion = async (id) => {
    setLoading(true);
    try {
      const resp = await obtenerReunionPorId(id);
      const reunionData = resp.data;
      setReunion({
        fecha: reunionData.fecha
          ? new Date(reunionData.fecha).toISOString().split("T")[0]
          : "",
        lugar: reunionData.lugar || "",
      });
    } catch (error) {
      console.error("Error al cargar reunión:", error);
      alert("No se pudo cargar la reunión");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setReunion({ ...reunion, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const dto = {
      fecha: reunion.fecha,
      lugar: reunion.lugar,
    };

    try {
      if (id) {
        await actualizarReunion(id, dto);
        alert("Reunión actualizada correctamente");
      } else {
        await crearReunion(dto);
        alert("Reunión creada correctamente");
      }
      navigate("/reuniones");
    } catch (error) {
      console.error("Error al guardar la reunión:", error);
      alert("Hubo un error al guardar la reunión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">
          {id ? "Editar Reunión" : "Nueva Reunión"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Fecha</label>
            <input
              type="date"
              name="fecha"
              className="form-input"
              value={reunion.fecha}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Lugar</label>
            <input
              type="text"
              name="lugar"
              className="form-input"
              value={reunion.lugar}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="form-btn btn-cancel"
              onClick={() => navigate("/reuniones")}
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
                  {id ? "Actualizar Reunión" : "Crear Reunión"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReunionComponent;
