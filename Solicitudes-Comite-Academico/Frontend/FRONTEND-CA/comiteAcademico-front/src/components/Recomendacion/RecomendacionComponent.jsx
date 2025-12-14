import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  obtenerDatosSolicitudParaRecomendacion, 
  crearRecomendacionCompleta 
} from "../../service/RecomendacionService";
import { obtenerTodosLineamientos } from "../../service/LineamientoService";
import { obtenerTodasReuniones } from "../../service/ReunionService";
import { obtenerTodasLasCategorias } from "../../service/CategoriaLineamientoService";
import "../../styles/form.css";
import "../../styles/recomendacion.css";

export const RecomendacionComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [datos, setDatos] = useState(null);
  const [lineamientos, setLineamientos] = useState([]);
  const [lineamientosFiltrados, setLineamientosFiltrados] = useState([]);
  const [reuniones, setReuniones] = useState([]);
  const [categorias, setCategorias] = useState([]);

  // Estados para los filtros
  const [filtros, setFiltros] = useState({
    categoria: "",
    subCapitulo: "",
    descripcion: ""
  });

  const [formData, setFormData] = useState({
    seRecomienda: false,
    motivosRecomendacion: "",
    lineamientoIds: [],
    reunionId: "",
  });

  useEffect(() => {
    cargarDatos();
    cargarLineamientos();
    cargarReuniones();
    cargarCategorias();
  }, []);

  // Efecto para aplicar filtros cuando cambien los lineamientos o los filtros
  useEffect(() => {
    aplicarFiltros();
  }, [lineamientos, filtros]);

  const cargarDatos = async () => {
    try {
      const resp = await obtenerDatosSolicitudParaRecomendacion(id);
      setDatos(resp.data);
    } catch (error) {
      console.error("Error al cargar datos:", error);
      alert("No se pudieron cargar los datos de la solicitud.");
    }
  };

  const cargarLineamientos = async () => {
    try {
      const resp = await obtenerTodosLineamientos();
      setLineamientos(resp.data || []);
    } catch (error) {
      console.error("Error al cargar lineamientos:", error);
      alert("No se pudieron cargar los lineamientos.");
    }
  };

  const cargarReuniones = async () => {
    try {
      const resp = await obtenerTodasReuniones();
      setReuniones(resp.data || []);
    } catch (error) {
      console.error("Error al cargar reuniones:", error);
      alert("No se pudieron cargar las reuniones.");
    }
  };

  const cargarCategorias = async () => {
    try {
      const resp = await obtenerTodasLasCategorias();
      setCategorias(resp.data || []);
    } catch (error) {
      console.error("Error al cargar categorías:", error);
    }
  };

  const aplicarFiltros = () => {
    let filtrados = [...lineamientos];

    // Filtrar por categoría
    if (filtros.categoria) {
      filtrados = filtrados.filter(lin => 
        lin.categoriaLineamiento && 
        lin.categoriaLineamiento.id.toString() === filtros.categoria
      );
    }

    // Filtrar por subcapítulo
    if (filtros.subCapitulo) {
      filtrados = filtrados.filter(lin =>
        lin.subCapitulo.toLowerCase().includes(filtros.subCapitulo.toLowerCase())
      );
    }

    // Filtrar por descripción
    if (filtros.descripcion) {
      filtrados = filtrados.filter(lin =>
        lin.descripcion.toLowerCase().includes(filtros.descripcion.toLowerCase())
      );
    }

    setLineamientosFiltrados(filtrados);
  };

  const handleFiltroChange = (e) => {
    const { name, value } = e.target;
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const limpiarFiltros = () => {
    setFiltros({
      categoria: "",
      subCapitulo: "",
      descripcion: ""
    });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "lineamientoIds") {
      const selectedId = parseInt(value);
      setFormData((prev) => {
        const alreadySelected = prev.lineamientoIds.includes(selectedId);
        return {
          ...prev,
          lineamientoIds: alreadySelected
            ? prev.lineamientoIds.filter((id) => id !== selectedId)
            : [...prev.lineamientoIds, selectedId],
        };
      });
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const toggleRecomendacion = () => {
    setFormData(prev => ({
      ...prev,
      seRecomienda: !prev.seRecomienda
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.reunionId) {
      alert("❌ Debes seleccionar una reunión.");
      return;
    }

    try {
      const dto = {
        solicitudId: datos.solicitudId,
        seRecomienda: formData.seRecomienda,
        motivosRecomendacion: formData.motivosRecomendacion,
        presidenteId: null,
        reunionId: formData.reunionId,
        lineamientoIds: formData.lineamientoIds,
      };

      const resp = await crearRecomendacionCompleta(dto);

      alert(
        `✅ Recomendación creada con éxito\nFolio: ${resp.data.folio}\nNúmero: ${resp.data.numeroRecomendacion}`
      );
      navigate("/solicitudes");
    } catch (error) {
      console.error("Error al guardar recomendación:", error);
      alert("❌ No se pudo guardar la recomendación.");
    }
  };

  if (!datos || reuniones.length === 0) return <p>Cargando datos...</p>;

  return (
    <div className="recomendacion-container">
      <h2>📝 Realizar recomendación</h2>
      <form onSubmit={handleSubmit} className="form">
        {/* Datos del Alumno */}
        <h3>Datos del Alumno</h3>
        <input type="text" value={datos.alumnoNombre} disabled />
        <input type="text" value={datos.carreraNombre} disabled />
        <input type="text" value={datos.alumnoNumeroControl} disabled />

        {/* Datos de la Solicitud */}
        <h3>Datos de la Solicitud</h3>
        <input type="text" value={datos.solicitudFolio} disabled />
        <input type="text" value={datos.asunto || ""} disabled />
        <textarea value={datos.descripcionSol} disabled />

        {/* Recomendación - Checkbox Mejorado */}
        <h3>Decisión de Recomendación</h3>
        <div className="recomendacion-toggle-container">
          <div 
            className={`recomendacion-toggle ${formData.seRecomienda ? 'active' : 'inactive'}`}
            onClick={toggleRecomendacion}
          >
            <div className="toggle-slider">
              <div className="toggle-knob"></div>
            </div>
            <div className="toggle-labels">
              <span className={`label-no ${!formData.seRecomienda ? 'active' : ''}`}>
                ❌ NO SE RECOMIENDA
              </span>
              <span className={`label-yes ${formData.seRecomienda ? 'active' : ''}`}>
                ✅ SÍ SE RECOMIENDA
              </span>
            </div>
          </div>
          <input
            type="hidden"
            name="seRecomienda"
            value={formData.seRecomienda}
          />
        </div>

        {/* Motivos */}
        <div className="form-group">
          <label htmlFor="motivosRecomendacion">Motivos de la Recomendación *</label>
          <textarea
            id="motivosRecomendacion"
            name="motivosRecomendacion"
            value={formData.motivosRecomendacion}
            onChange={handleChange}
            placeholder="Describa los motivos de la recomendación..."
            required
            rows="4"
          />
        </div>

        {/* Selección de Reunión */}
        <h3>Reunión</h3>
        <select
          name="reunionId"
          value={formData.reunionId}
          onChange={handleChange}
          required
        >
          <option value="">-- Selecciona una reunión --</option>
          {reuniones.map((r) => (
            <option key={r.id} value={r.id}>
              {r.fecha} - {r.lugar}
            </option>
          ))}
        </select>

        {/* Lineamientos con Filtros */}
        <div className="lineamientos-section">
          <h3>Lineamientos como motivos</h3>
          
          {/* Filtros de Búsqueda */}
          <div className="filtros-lineamientos">
            <div className="filtro-group">
              <label htmlFor="filtro-categoria">Filtrar por Categoría:</label>
              <select
                id="filtro-categoria"
                name="categoria"
                value={filtros.categoria}
                onChange={handleFiltroChange}
              >
                <option value="">Todas las categorías</option>
                {categorias.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.numCapitulo} - {cat.nombreCapitulo}
                  </option>
                ))}
              </select>
            </div>

            <div className="filtro-group">
              <label htmlFor="filtro-subcapitulo">Filtrar por Subcapítulo:</label>
              <input
                id="filtro-subcapitulo"
                type="text"
                name="subCapitulo"
                value={filtros.subCapitulo}
                onChange={handleFiltroChange}
                placeholder="Buscar por subcapítulo..."
              />
            </div>

            <div className="filtro-group">
              <label htmlFor="filtro-descripcion">Filtrar por Descripción:</label>
              <input
                id="filtro-descripcion"
                type="text"
                name="descripcion"
                value={filtros.descripcion}
                onChange={handleFiltroChange}
                placeholder="Buscar en descripción..."
              />
            </div>

            <button 
              type="button" 
              className="btn-limpiar-filtros"
              onClick={limpiarFiltros}
            >
              🗑️ Limpiar Filtros
            </button>
          </div>

          {/* Contador de resultados */}
          <div className="resultados-info">
            <p>
              Mostrando {lineamientosFiltrados.length} de {lineamientos.length} lineamientos
              {formData.lineamientoIds.length > 0 && 
                ` | ${formData.lineamientoIds.length} seleccionados`
              }
            </p>
          </div>

          {/* Lista de Lineamientos Filtrados */}
          <div className="lineamientos-multiselect">
            {lineamientosFiltrados.length === 0 ? (
              <div className="sin-resultados">
                📭 No se encontraron lineamientos con los filtros aplicados
              </div>
            ) : (
              lineamientosFiltrados.map((lin) => (
                <label key={lin.id} className="lineamiento-option">
                  <input
                    type="checkbox"
                    name="lineamientoIds"
                    value={lin.id}
                    checked={formData.lineamientoIds.includes(lin.id)}
                    onChange={handleChange}
                  />
                  <div className="lineamiento-content">
                    <div className="lineamiento-header">
                      <strong className="subcapitulo">{lin.subCapitulo}</strong>
                      {lin.categoriaLineamiento && (
                        <span className="categoria-badge">
                          {lin.categoriaLineamiento.numCapitulo}
                        </span>
                      )}
                    </div>
                    <div className="lineamiento-descripcion">
                      {lin.descripcion}
                    </div>
                    {lin.categoriaLineamiento && (
                      <div className="lineamiento-categoria">
                        📁 {lin.categoriaLineamiento.nombreCapitulo}
                      </div>
                    )}
                  </div>
                </label>
              ))
            )}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Guardar Recomendación
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/solicitudes")}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default RecomendacionComponent;





{/**
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  obtenerDatosSolicitudParaRecomendacion, 
  crearRecomendacionCompleta 
} from "../../service/RecomendacionService";
import { obtenerTodosLineamientos } from "../../service/LineamientoService";
import { obtenerTodasReuniones } from "../../service/ReunionService"; // nuevo servicio
import "../../styles/form.css";
import "../../styles/recomendacion.css";

export const RecomendacionComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [datos, setDatos] = useState(null);
  const [lineamientos, setLineamientos] = useState([]);
  const [reuniones, setReuniones] = useState([]);

  const [formData, setFormData] = useState({
    seRecomienda: false,
    motivosRecomendacion: "",
    lineamientoIds: [],
    reunionId: "", // ahora se selecciona del dropdown
  });

  useEffect(() => {
    cargarDatos();
    cargarLineamientos();
    cargarReuniones();
  }, []);

  const cargarDatos = async () => {
    try {
      const resp = await obtenerDatosSolicitudParaRecomendacion(id);
      setDatos(resp.data);
    } catch (error) {
      console.error("Error al cargar datos:", error);
      alert("No se pudieron cargar los datos de la solicitud.");
    }
  };

  const cargarLineamientos = async () => {
    try {
      const resp = await obtenerTodosLineamientos();
      setLineamientos(resp.data || []);
    } catch (error) {
      console.error("Error al cargar lineamientos:", error);
      alert("No se pudieron cargar los lineamientos.");
    }
  };

  const cargarReuniones = async () => {
    try {
      const resp = await obtenerTodasReuniones();
      setReuniones(resp.data || []);
    } catch (error) {
      console.error("Error al cargar reuniones:", error);
      alert("No se pudieron cargar las reuniones.");
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "lineamientoIds") {
      const selectedId = parseInt(value);
      setFormData((prev) => {
        const alreadySelected = prev.lineamientoIds.includes(selectedId);
        return {
          ...prev,
          lineamientoIds: alreadySelected
            ? prev.lineamientoIds.filter((id) => id !== selectedId)
            : [...prev.lineamientoIds, selectedId],
        };
      });
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.reunionId) {
      alert("❌ Debes seleccionar una reunión.");
      return;
    }

    try {
      const dto = {
        solicitudId: datos.solicitudId,
        seRecomienda: formData.seRecomienda,
        motivosRecomendacion: formData.motivosRecomendacion,
        presidenteId: null, // backend selecciona automáticamente
        reunionId: formData.reunionId,
        lineamientoIds: formData.lineamientoIds,
      };

      const resp = await crearRecomendacionCompleta(dto);

      alert(
        `✅ Recomendación creada con éxito\nFolio: ${resp.data.folio}\nNúmero: ${resp.data.numeroRecomendacion}`
      );
      navigate("/solicitudes");
    } catch (error) {
      console.error("Error al guardar recomendación:", error);
      alert("❌ No se pudo guardar la recomendación.");
    }
  };

  if (!datos || reuniones.length === 0) return <p>Cargando datos...</p>;

  return (
    <div className="recomendacion-container">
      <h2>📝 Realizar recomendación</h2>
      <form onSubmit={handleSubmit} className="form">
        {/* Datos del Alumno *
        <h3>Datos del Alumno</h3>
        <input type="text" value={datos.alumnoNombre} disabled />
        <input type="text" value={datos.carreraNombre} disabled />
        <input type="text" value={datos.alumnoNumeroControl} disabled />

        {/* Datos de la Solicitud *
        <h3>Datos de la Solicitud</h3>
        <input type="text" value={datos.solicitudFolio} disabled />
        <input type="text" value={datos.asunto || ""} disabled />
        <textarea value={datos.descripcionSol} disabled />

        {/* Recomendación *
        <h3>Recomendación</h3>
        <label>
          <input
            type="checkbox"
            name="seRecomienda"
            checked={formData.seRecomienda}
            onChange={handleChange}
          />
          ¿Se recomienda?
        </label>
        <textarea
          name="motivosRecomendacion"
          value={formData.motivosRecomendacion}
          onChange={handleChange}
          required
        />

        {/* Selección de Reunión *
        <h3>Reunión</h3>
        <select
          name="reunionId"
          value={formData.reunionId}
          onChange={handleChange}
          required
        >
          <option value="">-- Selecciona una reunión --</option>
          {reuniones.map((r) => (
            <option key={r.id} value={r.id}>
              {r.fecha} - {r.lugar}
            </option>
          ))}
        </select>

        {/* Lineamientos *
        <h3>Lineamientos como motivos</h3>
        <div className="lineamientos-multiselect">
          {lineamientos.map((lin) => (
            <label key={lin.id} className="lineamiento-option">
              <input
                type="checkbox"
                name="lineamientoIds"
                value={lin.id}
                checked={formData.lineamientoIds.includes(lin.id)}
                onChange={handleChange}
              />
              {lin.subCapitulo} - {lin.descripcion}
            </label>
          ))}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Guardar Recomendación
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/solicitudes")}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default RecomendacionComponent;
*/}
