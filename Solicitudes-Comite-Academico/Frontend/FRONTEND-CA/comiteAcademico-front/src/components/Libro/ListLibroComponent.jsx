import React, { useEffect, useState } from "react";
import {
  obtenerTodosLibros,
  eliminarLibro,
} from "../../service/LibroService";
import { useNavigate } from "react-router-dom";
import "../../styles/tables.css";
import "../../styles/colors.css";

export const ListLibroComponent = () => {
  const [libros, setLibros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    cargarLibros();
  }, []);

  const cargarLibros = async () => {
    setLoading(true);
    try {
      const resp = await obtenerTodosLibros();
      setLibros(resp.data || []);
    } catch (error) {
      console.error("Error al cargar libros:", error);
      alert("No se pudieron cargar los libros.");
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Desea eliminar este libro?")) return;
    setDeleteLoading(id);
    try {
      await eliminarLibro(id);
      setLibros(libros.filter((l) => l.id !== id));
      alert("Libro eliminado correctamente");
    } catch (error) {
      console.error("Error al eliminar libro:", error);
      alert("No se pudo eliminar el libro.");
    } finally {
      setDeleteLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <i className="bx bx-loader-alt bx-spin"></i> Cargando libros...
      </div>
    );
  }

  return (
    <div className="list-container">
      <div className="list-header">
        <div className="list-title-section">
          <h2 className="list-title">
            <i className="bx bx-book"></i> Libros
          </h2>
          <p className="list-subtitle">
            Administre los libros de actas del Comité Académico
          </p>
        </div>

        <div className="list-actions">
          <button className="btn-refresh" onClick={cargarLibros}>
            <i className="bx bx-refresh"></i> Actualizar
          </button>
          <button
            className="btn-add"
            onClick={() => navigate("/libros/nuevo")}
          >
            <i className="bx bx-plus"></i> Nuevo Libro
          </button>
        </div>
      </div>

      <div className="data-table-container">
        {libros.length === 0 ? (
          <div className="empty-state">
            <i className="bx bx-file-blank"></i>
            <h3>No hay libros registrados</h3>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Año</th>
                <th>Nombre</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {libros.map((libro) => (
                <tr key={libro.id}>
                  <td>#{libro.id}</td>
                  <td>{libro.anio}</td>
                  <td>{libro.nombreLibro}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn btn-update"
                        onClick={() => navigate(`/libros/editar/${libro.id}`)}
                      >
                        <i className="bx bx-edit-alt"></i> Editar
                      </button>
                      <button
                        className="action-btn btn-delete"
                        onClick={() => handleEliminar(libro.id)}
                        disabled={deleteLoading === libro.id}
                      >
                        {deleteLoading === libro.id ? (
                          <i className="bx bx-loader-alt bx-spin"></i>
                        ) : (
                          <i className="bx bx-trash"></i>
                        )}
                        {deleteLoading === libro.id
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

export default ListLibroComponent;
