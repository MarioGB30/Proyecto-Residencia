import React, { useEffect, useState } from "react";
import { FaToggleOn, FaToggleOff } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import {
  crearPeriodo,
  actualizarPeriodo,
  obtenerPeriodoPorId,
} from "../../services/PeriodoService";
import "./PeriodoComponent.css";

const PeriodoComponent = () => {
  const [numeroSemestre, setNumeroSemestre] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [activo, setActivo] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      obtenerPeriodoPorId(id).then((response) => {
        const p = response.data;
        setNumeroSemestre(p.numeroSemestre);
        setPeriodo(p.periodo);
        setFechaInicio(p.fechaInicio);
        setFechaFin(p.fechaFin);
          setActivo(p.activo === true || p.activo === 1 || p.activo === '1' || p.activo === 'true');
      });
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const periodoData = { numeroSemestre, periodo, fechaInicio, fechaFin, activo };
    const action = id
      ? actualizarPeriodo(id, periodoData)
      : crearPeriodo(periodoData);
    action.then(() => navigate("/periodos"));
  };

  return (
    <div className="periodo-container">
      <div className="periodo-card">
        <h2 className="periodo-title">
          {id ? "Editar Periodo" : "Registrar Nuevo Periodo"}
        </h2>

        <form onSubmit={handleSubmit} className="periodo-form space-y-6">
          <div>
            <label>Número de Semestre:</label>
            <input
              type="number"
              value={numeroSemestre}
              onChange={(e) => setNumeroSemestre(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Periodo (Ej: Ago-Dic 2025):</label>
            <input
              type="text"
              value={periodo}
              onChange={(e) => setPeriodo(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="checkbox"
                checked={activo}
                onChange={(e) => setActivo(e.target.checked)}
                style={{ marginRight: '8px', width: '20px', height: '20px' }}
              />
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', fontSize: '1.05rem', fontWeight: 600 }}>
                {activo ? <FaToggleOn style={{ color: '#0f5132', fontSize: '1.6rem' }} /> : <FaToggleOff style={{ color: '#6c757d', fontSize: '1.6rem' }} />} Activo
              </span>
            </label>
          </div>

          <div className="periodo-row">
            <div>
              <label>Fecha Inicio:</label>
              <input
                type="date"
                value={fechaInicio}
                onChange={(e) => setFechaInicio(e.target.value)}
                required
                className="calendar-input"
              />
            </div>
            <div>
              <label>Fecha Fin:</label>
              <input
                type="date"
                value={fechaFin}
                onChange={(e) => setFechaFin(e.target.value)}
                required
                className="calendar-input"
              />
            </div>
          </div>

          <div className="btn-container">
            <button type="submit" className="periodo-btn">
              {id ? "Actualizar" : "Guardar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PeriodoComponent;


