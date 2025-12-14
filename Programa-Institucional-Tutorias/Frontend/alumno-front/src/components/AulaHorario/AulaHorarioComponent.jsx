import React, { useState, useEffect } from "react";
import {
  crearAulaHorario,
  obtenerAulaHorarioPorId,
  actualizarAulaHorario,
} from "../../services/AulaHorarioService";
import { useNavigate, useParams } from "react-router-dom";
import "./AulaHorarioComponent.css";

// Opciones: valor en inglés (para backend) y etiqueta en español (para UI)
const diasSemanaOptions = [
  { value: "MONDAY", label: "Lunes" },
  { value: "TUESDAY", label: "Martes" },
  { value: "WEDNESDAY", label: "Miércoles" },
  { value: "THURSDAY", label: "Jueves" },
  { value: "FRIDAY", label: "Viernes" },
  { value: "SATURDAY", label: "Sábado" },
  // DOMINGO excluido según solicitud
];

const AulaHorarioComponent = () => {
  const [nombreAula, setNombreAula] = useState("");
  const [diaSemana, setDiaSemana] = useState("MONDAY");
  const [horaInicio, setHoraInicio] = useState("");
  const [horaFin, setHoraFin] = useState("");
  const [disponible, setDisponible] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();
  const esEdicion = Boolean(id);

  useEffect(() => {
    if (esEdicion) {
      obtenerAulaHorarioPorId(id).then((res) => {
        const data = res.data;
        setNombreAula(data.nombreAula);
        setDiaSemana(data.diaSemana);
        setHoraInicio(data.horaInicio);
        setHoraFin(data.horaFin);
        setDisponible(data.disponible);
      });
    }
  }, [id, esEdicion]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const horario = { nombreAula, diaSemana, horaInicio, horaFin, disponible };

    try {
      if (esEdicion) {
        await actualizarAulaHorario(id, horario);
        alert("✅ Horario actualizado correctamente.");
      } else {
        await crearAulaHorario(horario);
        alert("✅ Horario creado correctamente.");
      }
      navigate("/aula-horarios");
    } catch (error) {
      console.error("Error al guardar horario:", error);
      alert("❌ Ocurrió un error al guardar el horario.");
    }
  };

  return (
    <div className="form-container">
      <h2>{esEdicion ? "Editar Horario de Aula" : "Registrar Horario de Aula"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nombre del Aula</label>
          <input
            type="text"
            value={nombreAula}
            onChange={(e) => setNombreAula(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Día de la Semana</label>
          <select value={diaSemana} onChange={(e) => setDiaSemana(e.target.value)}>
            {diasSemanaOptions.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Hora de Inicio</label>
          <input
            type="time"
            value={horaInicio}
            onChange={(e) => setHoraInicio(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Hora de Fin</label>
          <input
            type="time"
            value={horaFin}
            onChange={(e) => setHoraFin(e.target.value)}
            required
          />
        </div>

        <div className="form-group checkbox-group">
          <label htmlFor="disponible" className="checkbox-label">
            Disponible
          </label>
          <label className="switch">
            <input
              id="disponible"
              type="checkbox"
              checked={disponible}
              onChange={(e) => setDisponible(e.target.checked)}
            />
            <span className="slider"></span>
          </label>
        </div>


        <div className="button-container">
          <button type="submit" className="btn-guardar">
            {esEdicion ? "Actualizar" : "Guardar"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/aula-horarios")}
            className="btn-cancelar"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default AulaHorarioComponent;


