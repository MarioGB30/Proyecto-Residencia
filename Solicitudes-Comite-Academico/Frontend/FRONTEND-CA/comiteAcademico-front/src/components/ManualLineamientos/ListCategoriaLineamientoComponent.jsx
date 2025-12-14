import React, { useEffect, useState } from "react";
import {
  obtenerTodasCategorias,
  eliminarCategoria,
  obtenerLineamientosPorCategoria,
} from "../../service/CategoriaLineamientoService";
import { useNavigate } from "react-router-dom";
import "../../styles/tables.css";
import "../../styles/colors.css";
import "../../styles/accordion.css"; // 👈 Nuevo archivo CSS para los acordeones

export const ListCategoriaLineamientoComponent = () => {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [lineamientosVisibles, setLineamientosVisibles] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    cargarCategorias();
  }, []);

  const cargarCategorias = async () => {
    setLoading(true);
    try {
      const resp = await obtenerTodasCategorias();
      setCategorias(resp.data || []);
    } catch (error) {
      console.error("Error al cargar categorías:", error);
      alert("No se pudieron cargar las categorías.");
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Desea eliminar esta categoría?")) return;
    setDeleteLoading(id);
    try {
      await eliminarCategoria(id);
      setCategorias(categorias.filter((c) => c.id !== id));
      alert("Categoría eliminada correctamente");
    } catch (error) {
      console.error("Error al eliminar categoría:", error);
      alert(
        error.response?.data?.message ||
          "No se pudo eliminar la categoría (puede tener lineamientos asociados)."
      );
    } finally {
      setDeleteLoading(null);
    }
  };

  const toggleLineamientos = async (id) => {
    if (lineamientosVisibles[id]) {
      // Si ya están visibles, ocultarlos
      setLineamientosVisibles((prev) => ({ ...prev, [id]: null }));
    } else {
      // Cargar lineamientos desde el backend
      try {
        const resp = await obtenerLineamientosPorCategoria(id);
        setLineamientosVisibles((prev) => ({
          ...prev,
          [id]: resp.data,
        }));
      } catch (error) {
        console.error("Error al cargar lineamientos:", error);
        alert("No se pudieron cargar los lineamientos.");
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <i className="bx bx-loader-alt bx-spin"></i> Cargando categorías...
      </div>
    );
  }

  return (
    <div className="list-container">
      <div className="list-header">
        <div className="list-title-section">
          <h2 className="list-title">
            <i className="bx bx-category-alt"></i> Categorías de Lineamientos
          </h2>
          <p className="list-subtitle">
            Administre las categorías de lineamientos
          </p>
        </div>

        <div className="list-actions">
          <button className="btn-refresh" onClick={cargarCategorias}>
            <i className="bx bx-refresh"></i> Actualizar
          </button>
          <button
            className="btn-add"
            onClick={() => navigate("/categorias-lineamientos/nueva")}
          >
            <i className="bx bx-plus"></i> Nueva Categoría
          </button>
        </div>
      </div>

      <div className="accordion-container">
        {categorias.length === 0 ? (
          <div className="empty-state">
            <i className="bx bx-file-blank"></i>
            <h3>No hay categorías registradas</h3>
          </div>
        ) : (
          categorias.map((cat) => (
            <div key={cat.id} className="accordion-item">
              <div className="accordion-header">
                <div>
                  <strong>#{cat.id}</strong> - {cat.numCapitulo} |{" "}
                  {cat.nombreCapitulo}
                </div>
                <div className="action-buttons">
                  <button
                    className="action-btn btn-update"
                    onClick={() =>
                      navigate(`/categorias-lineamientos/editar/${cat.id}`)
                    }
                  >
                    <i className="bx bx-edit-alt"></i> Editar
                  </button>
                  <button
                    className="action-btn btn-delete"
                    onClick={() => handleEliminar(cat.id)}
                    disabled={deleteLoading === cat.id}
                  >
                    {deleteLoading === cat.id ? (
                      <i className="bx bx-loader-alt bx-spin"></i>
                    ) : (
                      <i className="bx bx-trash"></i>
                    )}
                    {deleteLoading === cat.id ? "Eliminando..." : "Eliminar"}
                  </button>
                  <button
                    className="action-btn btn-view"
                    onClick={() => toggleLineamientos(cat.id)}
                  >
                    <i className="bx bx-book-open"></i>{" "}
                    {lineamientosVisibles[cat.id]
                      ? "Ocultar lineamientos"
                      : "Mostrar lineamientos"}
                  </button>
                </div>
              </div>

              {lineamientosVisibles[cat.id] && (
                <div className="accordion-content">
                  {lineamientosVisibles[cat.id].length === 0 ? (
                    <p>No hay lineamientos para esta categoría.</p>
                  ) : (
                    <ul>
                      {lineamientosVisibles[cat.id].map((lin) => (
                        <li key={lin.id}>
                          <strong>{lin.subCapitulo}:</strong> {lin.descripcion}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ListCategoriaLineamientoComponent;



/*
import React, { useEffect, useState } from "react";
import {
  obtenerTodasCategorias,
  eliminarCategoria,
  obtenerLineamientosPorCategoria,
} from "../../service/CategoriaLineamientoService";
import { useNavigate } from "react-router-dom";
import "../../styles/tables.css";
import "../../styles/colors.css";

export const ListCategoriaLineamientoComponent = () => {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [lineamientosVisibles, setLineamientosVisibles] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    cargarCategorias();
  }, []);

  const cargarCategorias = async () => {
    setLoading(true);
    try {
      const resp = await obtenerTodasCategorias();
      setCategorias(resp.data || []);
    } catch (error) {
      console.error("Error al cargar categorías:", error);
      alert("No se pudieron cargar las categorías.");
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Desea eliminar esta categoría?")) return;
    setDeleteLoading(id);
    try {
      await eliminarCategoria(id);
      setCategorias(categorias.filter((c) => c.id !== id));
      alert("Categoría eliminada correctamente");
    } catch (error) {
      console.error("Error al eliminar categoría:", error);
      alert(
        error.response?.data?.message ||
          "No se pudo eliminar la categoría (puede tener lineamientos asociados)."
      );
    } finally {
      setDeleteLoading(null);
    }
  };

  const toggleLineamientos = async (id) => {
    if (lineamientosVisibles[id]) {
      // Si ya están visibles, ocultarlos
      setLineamientosVisibles((prev) => ({ ...prev, [id]: null }));
    } else {
      // Cargar lineamientos desde el backend
      try {
        const resp = await obtenerLineamientosPorCategoria(id);
        setLineamientosVisibles((prev) => ({
          ...prev,
          [id]: resp.data,
        }));
      } catch (error) {
        console.error("Error al cargar lineamientos:", error);
        alert("No se pudieron cargar los lineamientos.");
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <i className="bx bx-loader-alt bx-spin"></i> Cargando categorías...
      </div>
    );
  }

  return (
    <div className="list-container">
      <div className="list-header">
        <div className="list-title-section">
          <h2 className="list-title">
            <i className="bx bx-category-alt"></i> Categorías de Lineamientos
          </h2>
          <p className="list-subtitle">Administre las categorías de lineamientos</p>
        </div>

        <div className="list-actions">
          <button className="btn-refresh" onClick={cargarCategorias}>
            <i className="bx bx-refresh"></i> Actualizar
          </button>
          <button
            className="btn-add"
            onClick={() => navigate("/categorias-lineamientos/nueva")}
          >
            <i className="bx bx-plus"></i> Nueva Categoría
          </button>
        </div>
      </div>

      <div className="data-table-container">
        {categorias.length === 0 ? (
          <div className="empty-state">
            <i className="bx bx-file-blank"></i>
            <h3>No hay categorías registradas</h3>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Número de Capítulo</th>
                <th>Nombre del Capítulo</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {categorias.map((cat) => (
                <React.Fragment key={cat.id}>
                  <tr>
                    <td>#{cat.id}</td>
                    <td>{cat.numCapitulo}</td>
                    <td>{cat.nombreCapitulo}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="action-btn btn-update"
                          onClick={() =>
                            navigate(`/categorias-lineamientos/editar/${cat.id}`)
                          }
                        >
                          <i className="bx bx-edit-alt"></i> Editar
                        </button>
                        <button
                          className="action-btn btn-delete"
                          onClick={() => handleEliminar(cat.id)}
                          disabled={deleteLoading === cat.id}
                        >
                          {deleteLoading === cat.id ? (
                            <i className="bx bx-loader-alt bx-spin"></i>
                          ) : (
                            <i className="bx bx-trash"></i>
                          )}
                          {deleteLoading === cat.id
                            ? "Eliminando..."
                            : "Eliminar"}
                        </button>
                        <button
                          className="action-btn btn-view"
                          onClick={() => toggleLineamientos(cat.id)}
                        >
                          <i className="bx bx-book-open"></i> Mostrar lineamientos
                        </button>
                      </div>
                    </td>
                  </tr>

                  {/* Línea extra para mostrar lineamientos si existen *
                  {lineamientosVisibles[cat.id] && (
                    <tr>
                      <td colSpan="4">
                        <div className="lineamientos-list">
                          {lineamientosVisibles[cat.id].length === 0 ? (
                            <p>No hay lineamientos para esta categoría.</p>
                          ) : (
                            <ul>
                              {lineamientosVisibles[cat.id].map((lin) => (
                                <li key={lin.id}>
                                  <strong>{lin.subCapitulo}:</strong>{" "}
                                  {lin.descripcion}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ListCategoriaLineamientoComponent;
*/
