import React, { useEffect, useState } from "react";
import {
  obtenerTodasFirmas,
  eliminarFirma,
} from "../../service/FirmaQRService";
import { useNavigate } from "react-router-dom";
import "../../styles/tables.css";
import "../../styles/colors.css";

export const ListFirmaQRComponent = () => {
  const [firmas, setFirmas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    cargarFirmas();
  }, []);

  const cargarFirmas = async () => {
    setLoading(true);
    try {
      const resp = await obtenerTodasFirmas();
      setFirmas(resp.data || []);
    } catch (error) {
      console.error("Error al cargar firmas:", error);
      alert("No se pudieron cargar las firmas.");
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Desea eliminar esta firma?")) return;
    setDeleteLoading(id);
    try {
      await eliminarFirma(id);
      setFirmas(firmas.filter((f) => f.idFirma !== id));
      alert("Firma eliminada correctamente");
    } catch (error) {
      console.error("Error al eliminar firma:", error);
      alert("No se pudo eliminar la firma");
    } finally {
      setDeleteLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <i className="bx bx-loader-alt bx-spin"></i> Cargando firmas...
      </div>
    );
  }

  return (
    <div className="list-container">
      <div className="list-header">
        <div className="list-title-section">
          <h2 className="list-title">
            <i className="bx bx-qr"></i> Gestión de Firmas QR
          </h2>
          <p className="list-subtitle">Administre las firmas registradas</p>
        </div>

        <div className="list-actions">
          <button className="btn-refresh" onClick={cargarFirmas}>
            <i className="bx bx-refresh"></i> Actualizar
          </button>
          <button
            className="btn-add"
            onClick={() => navigate("/firmas/nueva")}
          >
            <i className="bx bx-plus"></i> Nueva Firma
          </button>
        </div>
      </div>

      <div className="data-table-container">
        {firmas.length === 0 ? (
          <div className="empty-state">
            <i className="bx bx-file-blank"></i>
            <h3>No hay firmas registradas</h3>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Ruta Firma</th>
                <th>Empleado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {firmas.map((firma) => (
                <tr key={firma.idFirma}>
                  <td>#{firma.idFirma}</td>
                  <td>{firma.rutaFirma}</td>
                  <td>
                    {firma.empleado
                      ? `${firma.empleado.nombreEmpleado} (${firma.empleado.claveEmpleado})`
                      : "Sin asignar"}
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn btn-update"
                        onClick={() => navigate(`/firmas/editar/${firma.idFirma}`)}
                      >
                        <i className="bx bx-edit-alt"></i> Editar
                      </button>
                      <button
                        className="action-btn btn-delete"
                        onClick={() => handleEliminar(firma.idFirma)}
                        disabled={deleteLoading === firma.idFirma}
                      >
                        {deleteLoading === firma.idFirma ? (
                          <i className="bx bx-loader-alt bx-spin"></i>
                        ) : (
                          <i className="bx bx-trash"></i>
                        )}
                        {deleteLoading === firma.idFirma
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

export default ListFirmaQRComponent;
