import React, { useEffect, useState } from "react";
import {
  obtenerTodosLineamientos,
  eliminarLineamiento,
} from "../../service/LineamientoService";
import { useNavigate } from "react-router-dom";
import "../../styles/tables.css";
import "../../styles/colors.css";

export const ListLineamientoComponent = () => {
  const [lineamientos, setLineamientos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    cargarLineamientos();
  }, []);

  const cargarLineamientos = async () => {
    setLoading(true);
    try {
      const resp = await obtenerTodosLineamientos();
      setLineamientos(resp.data || []);
    } catch (error) {
      console.error("Error al cargar lineamientos:", error);
      alert("No se pudieron cargar los lineamientos.");
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Desea eliminar este lineamiento?")) return;
    setDeleteLoading(id);
    try {
      await eliminarLineamiento(id);
      setLineamientos(lineamientos.filter((l) => l.id !== id));
      alert("Lineamiento eliminado correctamente");
    } catch (error) {
      console.error("Error al eliminar lineamiento:", error);
      alert("No se pudo eliminar el lineamiento.");
    } finally {
      setDeleteLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <i className="bx bx-loader-alt bx-spin"></i> Cargando lineamientos...
      </div>
    );
  }

  return (
    <div className="list-container">
      <div className="list-header">
        <div className="list-title-section">
          <h2 className="list-title">
            <i className="bx bx-book-content"></i> Manual de Lineamientos
          </h2>
          <p className="list-subtitle">Administre los lineamientos por capítulo</p>
        </div>

        <div className="list-actions">
          <button className="btn-refresh" onClick={cargarLineamientos}>
            <i className="bx bx-refresh"></i> Actualizar
          </button>
          <button
            className="btn-add"
            onClick={() => navigate("/lineamientos/nuevo")}
          >
            <i className="bx bx-plus"></i> Nuevo Lineamiento
          </button>
        </div>
      </div>

      <div className="data-table-container">
        {lineamientos.length === 0 ? (
          <div className="empty-state">
            <i className="bx bx-file-blank"></i>
            <h3>No hay lineamientos registrados</h3>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Sub Capítulo</th>
                <th>Descripción</th>
                <th>Categoría</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {lineamientos.map((lin) => (
                <tr key={lin.id}>
                  <td>#{lin.id}</td>
                  <td>{lin.subCapitulo}</td>
                  <td>{lin.descripcion}</td>
                  <td>
                    {lin.categoriaLineamiento
                      ? `${lin.categoriaLineamiento.numCapitulo} - ${lin.categoriaLineamiento.nombreCapitulo}`
                      : "Sin categoría"}
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn btn-update"
                        onClick={() => navigate(`/lineamientos/editar/${lin.id}`)}
                      >
                        <i className="bx bx-edit-alt"></i> Editar
                      </button>
                      <button
                        className="action-btn btn-delete"
                        onClick={() => handleEliminar(lin.id)}
                        disabled={deleteLoading === lin.id}
                      >
                        {deleteLoading === lin.id ? (
                          <i className="bx bx-loader-alt bx-spin"></i>
                        ) : (
                          <i className="bx bx-trash"></i>
                        )}
                        {deleteLoading === lin.id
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

export default ListLineamientoComponent;
