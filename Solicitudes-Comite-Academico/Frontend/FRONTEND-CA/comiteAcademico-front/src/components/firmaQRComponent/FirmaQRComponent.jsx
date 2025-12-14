import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  crearFirma,
  actualizarFirma,
  obtenerFirmaPorId,
} from "../../service/FirmaQRService";
import { listarEmpleados } from "../../service/EmpleadoService";
import "../../styles/form.css";

export const FirmaQRComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [firma, setFirma] = useState({
    rutaFirma: "",
    empleado: { idEmpleado: "" },
  });
  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    cargarEmpleados();
    if (id) {
      cargarFirma(id);
    }
  }, [id]);

  const cargarEmpleados = async () => {
    try {
      const resp = await listarEmpleados();
      setEmpleados(resp.data || []);
    } catch (error) {
      console.error("Error al cargar empleados:", error);
      alert("No se pudieron cargar los empleados.");
    }
  };

  const cargarFirma = async (id) => {
    setLoading(true);
    try {
      const resp = await obtenerFirmaPorId(id);
      setFirma(resp.data);
    } catch (error) {
      console.error("Error al cargar firma:", error);
      alert("No se pudo cargar la firma");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "empleado") {
      setFirma({ ...firma, empleado: { idEmpleado: value } });
    } else {
      setFirma({ ...firma, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) {
        await actualizarFirma(id, firma);
        alert("Firma actualizada correctamente");
      } else {
        await crearFirma(firma);
        alert("Firma creada correctamente");
      }
      navigate("/firmas");
    } catch (error) {
      console.error("Error al guardar la firma:", error);
      alert("Hubo un error al guardar la firma");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">
          {id ? "Editar Firma QR" : "Nueva Firma QR"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Ruta de la Firma</label>
            <input
              type="text"
              name="rutaFirma"
              className="form-input"
              value={firma.rutaFirma}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Empleado</label>
            <select
              name="empleado"
              className="form-select"
              value={firma.empleado?.idEmpleado || ""}
              onChange={handleChange}
              required
            >
              <option value="">-- Seleccione un empleado --</option>
              {empleados.map((emp) => (
                <option key={emp.idEmpleado} value={emp.idEmpleado}>
                  {emp.nombreEmpleado} ({emp.claveEmpleado})
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={() => navigate("/firmas")}
            >
              Cancelar
            </button>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Guardando..." : id ? "Actualizar" : "Crear"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FirmaQRComponent;
