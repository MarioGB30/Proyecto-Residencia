import React, { useEffect, useState } from "react";
import {
  obtenerTodasReuniones,
  eliminarReunion,
} from "../../service/ReunionService";
import { useNavigate } from "react-router-dom";
import "../../styles/tables.css";
import "../../styles/colors.css";

export const ListReunionComponent = () => {
  const [reuniones, setReuniones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    cargarReuniones();
  }, []);

  const cargarReuniones = async () => {
    setLoading(true);
    try {
      const resp = await obtenerTodasReuniones();
      setReuniones(resp.data || []);
    } catch (error) {
      console.error("Error al cargar reuniones:", error);
      alert("No se pudieron cargar las reuniones.");
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Desea eliminar esta reunión?")) return;
    setDeleteLoading(id);
    try {
      await eliminarReunion(id);
      setReuniones(reuniones.filter((r) => r.id !== id));
      alert("Reunión eliminada correctamente");
    } catch (error) {
      console.error("Error al eliminar reunión:", error);
      alert("No se pudo eliminar la reunión.");
    } finally {
      setDeleteLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <i className="bx bx-loader-alt bx-spin"></i> Cargando reuniones...
      </div>
    );
  }

  return (
    <div className="list-container">
      <div className="list-header">
        <div className="list-title-section">
          <h2 className="list-title">
            <i className="bx bx-calendar-event"></i> Reuniones
          </h2>
          <p className="list-subtitle">
            Administre las reuniones del Comité Académico
          </p>
        </div>

        <div className="list-actions">
          <button className="btn-refresh" onClick={cargarReuniones}>
            <i className="bx bx-refresh"></i> Actualizar
          </button>
          <button
            className="btn-add"
            onClick={() => navigate("/reuniones/nueva")}
          >
            <i className="bx bx-plus"></i> Nueva Reunión
          </button>
        </div>
      </div>

      <div className="data-table-container">
        {reuniones.length === 0 ? (
          <div className="empty-state">
            <i className="bx bx-file-blank"></i>
            <h3>No hay reuniones registradas</h3>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Fecha</th>
                <th>Lugar</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {reuniones.map((reunion) => (
                <tr key={reunion.id}>
                  <td>#{reunion.id}</td>
                  <td>
                    {reunion.fecha
                      ? new Date(reunion.fecha).toLocaleDateString()
                      : "Sin fecha"}
                  </td>
                  <td>{reunion.lugar}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn btn-update"
                        onClick={() => navigate(`/reuniones/editar/${reunion.id}`)}
                      >
                        <i className="bx bx-edit-alt"></i> Editar
                      </button>
                      <button
                        className="action-btn btn-delete"
                        onClick={() => handleEliminar(reunion.id)}
                        disabled={deleteLoading === reunion.id}
                      >
                        {deleteLoading === reunion.id ? (
                          <i className="bx bx-loader-alt bx-spin"></i>
                        ) : (
                          <i className="bx bx-trash"></i>
                        )}
                        {deleteLoading === reunion.id
                          ? "Eliminando..."
                          : "Eliminar"}
                      </button>
                    </div>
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

export default ListReunionComponent;
