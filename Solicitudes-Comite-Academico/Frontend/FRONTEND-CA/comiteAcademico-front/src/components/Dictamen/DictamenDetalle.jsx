import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DictamenService } from "../../service/DictamenService";
import { obtenerRecomendacionPorId } from "../../service/RecomendacionService";
import { obtenerSolicitudPorId } from "../../service/SolicitudService";
import { ManualLineamientosDictamenService } from "../../service/ManualLineamientosDictamenService";
import { ChevronDown, ChevronUp, ArrowLeft, FileText, BookOpen, User, AlertCircle } from "lucide-react";
import "./DictamenDetalle.css";

export const DictamenDetalle = () => {
  const { recomendacionId } = useParams();
  const navigate = useNavigate();

  const [dictamen, setDictamen] = useState(null);
  const [recomendacion, setRecomendacion] = useState(null);
  const [solicitud, setSolicitud] = useState(null);
  const [lineamientos, setLineamientos] = useState([]);
  const [showRecomendacion, setShowRecomendacion] = useState(false);
  const [showSolicitud, setShowSolicitud] = useState(false);
  const [showLineamientos, setShowLineamientos] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
    // eslint-disable-next-line
  }, [recomendacionId]);

  const cargarDatos = async () => {
    setLoading(true);
    try {
      // 1. Obtener dictamen por recomendación
      const dictamenData = await DictamenService.obtenerDictamenPorRecomendacion(recomendacionId);
      setDictamen(dictamenData);

      // 2. Obtener recomendación
      const recomendacionData = await obtenerRecomendacionPorId(recomendacionId);
      setRecomendacion(recomendacionData.data);

      // 3. Obtener solicitud
      if (recomendacionData.data && recomendacionData.data.solicitudId) {
        const solicitudData = await obtenerSolicitudPorId(recomendacionData.data.solicitudId);
        setSolicitud(solicitudData.data);
      }

      // 4. Obtener lineamientos del dictamen
      if (dictamenData && dictamenData.length > 0 && dictamenData[0].id) {
        const lineamientosData = await ManualLineamientosDictamenService.obtenerLineamientosPorDictamen(dictamenData[0].id);
        setLineamientos(lineamientosData || []);
      }
    } catch (error) {
      alert("Error al cargar los datos del dictamen");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dictamen-detalle-container">
        <div className="loading-text">Cargando información...</div>
      </div>
    );
  }

  if (!dictamen || !recomendacion || !solicitud) {
    return (
      <div className="dictamen-detalle-container">
        <div className="error-text">
          <AlertCircle size={32} />
          No se encontró información completa.
        </div>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} /> Regresar
        </button>
      </div>
    );
  }

  return (
    <div className="dictamen-detalle-container">
      <button className="btn btn-secondary" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Regresar
      </button>
      <h2>
        <FileText size={28} /> Dictamen Oficial
      </h2>
      <div className="dictamen-card">
        <h3>Información del Dictamen</h3>
        <div className="info-grid">
          <div className="info-item"><strong>Folio:</strong> {dictamen.folio}</div>
          <div className="info-item"><strong>Fecha:</strong> {dictamen.fechaDictamen ? new Date(dictamen.fechaDictamen).toLocaleDateString() : "-"}</div>
          <div className="info-item"><strong>Número de Dictamen:</strong> {dictamen.numeroDictamen}</div>
          <div className="info-item"><strong>Decisión:</strong> {dictamen.desicionFinal}</div>
          <div className="info-item"><strong>Referencia:</strong> {dictamen.referencia}</div>
          <div className="info-item"><strong>Lugar:</strong> {dictamen.lugar}</div>
          <div className="info-item"><strong>Director(a):</strong> {dictamen.directorA?.nombreEmpleado || "-"}</div>
        </div>
      </div>

      {/* Lineamientos */}
      <div className="section-toggle" onClick={() => setShowLineamientos(v => !v)}>
        <button className="btn btn-toggle">
          <BookOpen size={18} />
          Lineamientos Aplicados
          {showLineamientos ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>
      {showLineamientos && (
        <div className="lineamientos-card">
          {lineamientos.length === 0 ? (
            <div className="empty-state">
              <AlertCircle size={24} />
              <span>No hay lineamientos asociados a este dictamen.</span>
            </div>
          ) : (
            <ul className="lineamientos-list">
              {lineamientos.map((l, idx) => (
                <li key={l.id || idx}>
                  <strong>{l.subCapitulo}</strong>
                  <div className="lineamiento-desc">{l.descripcion}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Recomendación */}
      <div className="section-toggle" onClick={() => setShowRecomendacion(v => !v)}>
        <button className="btn btn-toggle">
          <BookOpen size={18} />
          Recomendación
          {showRecomendacion ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>
      {showRecomendacion && (
        <div className="recomendacion-card">
          <h3>Información de la Recomendación</h3>
          <div className="info-grid">
            <div className="info-item"><strong>Folio:</strong> {recomendacion.folio}</div>
            <div className="info-item"><strong>Asunto:</strong> {recomendacion.asunto}</div>
            <div className="info-item"><strong>Motivos:</strong> {recomendacion.motivosRecomendacion}</div>
            <div className="info-item"><strong>Decisión Comité:</strong> {recomendacion.seRecomienda ? "SÍ SE RECOMIENDA" : "NO SE RECOMIENDA"}</div>
          </div>
        </div>
      )}

      {/* Solicitud */}
      <div className="section-toggle" onClick={() => setShowSolicitud(v => !v)}>
        <button className="btn btn-toggle">
          <User size={18} />
          Solicitud
          {showSolicitud ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>
      {showSolicitud && (
        <div className="solicitud-card">
          <h3>Información de la Solicitud</h3>
          <div className="info-grid">
            <div className="info-item"><strong>Folio:</strong> {solicitud.folio}</div>
            <div className="info-item"><strong>Alumno:</strong> {solicitud.alumno?.nombreAlumno}</div>
            <div className="info-item"><strong>Carrera:</strong> {solicitud.alumno?.carrera?.nombre}</div>
            <div className="info-item"><strong>Asunto:</strong> {solicitud.asunto}</div>
            <div className="info-item"><strong>Descripción:</strong> {solicitud.descripcion_sol}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DictamenDetalle;