import React, { useEffect, useState } from "react";
import {
  listarAulaHorarios,
  eliminarAulaHorario,
} from "../../services/AulaHorarioService";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrashAlt, FaPlusCircle } from "react-icons/fa";
import "./ListAulaHorarioComponent.css";

// Mapa para mostrar los días en español (key en mayúsculas esperada desde backend)
const diaSemanaMap = {
  MONDAY: "Lunes",
  TUESDAY: "Martes",
  WEDNESDAY: "Miércoles",
  THURSDAY: "Jueves",
  FRIDAY: "Viernes",
  SATURDAY: "Sábado",
  SUNDAY: "Domingo",
};

const ListAulaHorarioComponent = () => {
  const [horarios, setHorarios] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    cargarHorarios();
  }, []);

  const cargarHorarios = async () => {
    try {
      const res = await listarAulaHorarios();
      setHorarios(res.data);
    } catch (error) {
      console.error("Error al cargar horarios:", error);
    }
  };

  const eliminar = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este horario?")) {
      await eliminarAulaHorario(id);
      cargarHorarios();
    }
  };

  return (
    <div className="list-container">
      <div className="list-header">
        <h2 className="list-title">Gestión de Horarios de Aula</h2>
        <div>
          <button
            onClick={() => navigate("/aula-horarios/nuevo")}
            className="list-add-btn"
          >
            <FaPlusCircle className="mr-1" /> Nuevo Horario
          </button>
        </div>
      </div>

      {/* Tabla por días: encabezado Lunes-Sábado y columnas con horarios */}
      <div className="days-table-wrapper">
        <table className="days-table">
          <thead>
            <tr>
              {['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'].map(d => (
                <th key={d}>{diaSemanaMap[d]}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {
              // construir agrupación y filas dinámicas
            }
            {(() => {
              const diasOrder = ['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];
              const grouped = {};
              diasOrder.forEach(d => {
                grouped[d] = (horarios || [])
                  .filter(h => ((h.diaSemana||'').toUpperCase() === d))
                  .sort((a,b) => (a.horaInicio || '').localeCompare(b.horaInicio || ''));
              });
              const maxRows = Math.max(0, ...diasOrder.map(d => grouped[d].length));
              if (maxRows === 0) {
                return (
                  <tr>
                    <td colSpan={6} className="no-data">No hay horarios registrados</td>
                  </tr>
                );
              }
              const rows = [];
              for (let i = 0; i < maxRows; i++) {
                rows.push(
                  <tr key={i}>
                    {diasOrder.map(d => {
                      const h = grouped[d][i];
                      return (
                        <td key={d + '-' + i} className="day-cell">
                          {h ? (
                            <div className={`slot ${h.disponible ? 'slot-available' : 'slot-unavailable'}`}>
                              <div className="slot-time">{h.horaInicio} - {h.horaFin}</div>
                              <div className="slot-aula">{h.nombreAula}</div>

                              {h.maestros && h.maestros.length > 0 ? (
                                <div className="slot-maestro">Ocupado por: <strong>{h.maestros[0].nombre}</strong></div>
                              ) : (
                                <div className="slot-maestro text-muted">Libre</div>
                              )}

                              <div className="slot-actions">
                                <button className="btn-edit-small" onClick={() => navigate(`/aula-horarios/editar/${h.id}`)} title="Editar"><FaEdit /></button>
                                <button className="btn-delete-small" onClick={() => eliminar(h.id)} title="Eliminar"><FaTrashAlt /></button>
                              </div>
                            </div>
                          ) : null}
                        </td>
                      );
                    })}
                  </tr>
                );
              }
              return rows;
            })()}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListAulaHorarioComponent;


