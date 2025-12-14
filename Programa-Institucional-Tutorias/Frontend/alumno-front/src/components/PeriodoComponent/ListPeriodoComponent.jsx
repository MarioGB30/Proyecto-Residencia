import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrashAlt, FaToggleOn, FaToggleOff } from "react-icons/fa";
import {
  listarPeriodos as obtenerPeriodos,
  eliminarPeriodo,
  actualizarPeriodo,
  toggleActivoPeriodo,
} from "../../services/PeriodoService";
import "./ListPeriodoComponent.css";

const ListPeriodoComponent = () => {
  const [periodos, setPeriodos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    obtenerPeriodos().then((response) => {
      setPeriodos(response.data);
    });
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este periodo?")) {
      eliminarPeriodo(id).then(() =>
        setPeriodos(periodos.filter((p) => p.id !== id))
      );
    }
  };

  const handleToggleActivo = async (periodoObj) => {
    if (!periodoObj || !periodoObj.idSemestre) return;
    const id = periodoObj.idSemestre;
    // Calcular nuevo estado
    const nuevoActivo = !(periodoObj.activo === true || periodoObj.activo === 1 || String(periodoObj.activo) === '1' || String(periodoObj.activo).toLowerCase() === 'true');

    // Actualización optimista en UI
    setPeriodos(prev => prev.map(p => p.idSemestre === id ? { ...p, activo: nuevoActivo } : p));

    try {
      // Llamada ligera al nuevo endpoint PATCH que actualiza solo 'activo'
      await toggleActivoPeriodo(id, nuevoActivo);
    } catch (err) {
      console.error('Error toggling activo for periodo', id, err);
      // Revertir en caso de error
      setPeriodos(prev => prev.map(p => p.idSemestre === id ? { ...p, activo: periodoObj.activo } : p));
      alert('No se pudo cambiar el estado activo. Revisa la consola.');
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    return d.toLocaleDateString('es-ES');
  };

  return (
    <div className="list-container">
      <div className="list-header">
        <h2 className="list-title">Gestión de Periodos</h2>
        <button
          onClick={() => navigate("/add-periodo")}
          className="list-add-btn"
        >
          + Nuevo Periodo
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="list-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Semestre</th>
              <th>Periodo</th>
              <th>Fecha Inicio</th>
              <th>Fecha Fin</th>
              <th>Activo</th>
              <th className="text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {periodos.map((periodo) => (
              <tr key={periodo.idSemestre}>
                <td>{periodo.idSemestre}</td>
                <td>{periodo.numeroSemestre}</td>
                <td>{periodo.periodo}</td>
                <td>{formatDate(periodo.fechaInicio)}</td>
                <td>{formatDate(periodo.fechaFin)}</td>
                <td style={{ textAlign: 'center' }}>
                  {periodo.activo === true || periodo.activo === 1 || periodo.activo === '1' || periodo.activo === 'true' ? (
                    <span style={{ color: '#0f5132', background: '#d1e7dd', padding: '4px 8px', borderRadius: '6px', fontWeight: '600' }}>Activo</span>
                  ) : (
                    <span style={{ color: '#842029', background: '#f8d7da', padding: '4px 8px', borderRadius: '6px', fontWeight: '600' }}>Inactivo</span>
                  )}
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      onClick={() =>
                        navigate(`/edit-periodo/${periodo.idSemestre}`)
                      }
                      className="btn-edit"
                    >
                      <FaEdit className="mr-1" /> Editar
                    </button>
                    <button
                      onClick={() => handleDelete(periodo.idSemestre)}
                      className="btn-delete"
                    >
                      <FaTrashAlt className="mr-1" /> Eliminar
                    </button>
                    <button
                      onClick={() => handleToggleActivo(periodo)}
                      className="btn-toggle"
                      style={{ marginLeft: '8px', display: 'inline-flex', alignItems: 'center' }}
                      title={periodo.activo ? 'Desactivar periodo' : 'Activar periodo'}
                      aria-label={periodo.activo ? 'Desactivar periodo' : 'Activar periodo'}
                    >
                      {periodo.activo ? (
                        <>
                          <FaToggleOn style={{ marginRight: '6px' }} /> Desactivar
                        </>
                      ) : (
                        <>
                          <FaToggleOff style={{ marginRight: '6px' }} /> Activar
                        </>
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {periodos.length === 0 && (
              <tr>
                <td colSpan="7" className="no-data">
                  No hay periodos registrados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListPeriodoComponent;



