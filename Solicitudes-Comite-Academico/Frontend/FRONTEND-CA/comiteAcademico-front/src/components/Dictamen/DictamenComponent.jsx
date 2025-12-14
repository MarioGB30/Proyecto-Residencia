import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  Save, 
  Download, 
  ArrowLeft, 
  FileText, 
  User, 
  BookOpen,
  CheckCircle,
  XCircle,
  Plus,
  Trash2,
  Search,
  AlertCircle
} from "lucide-react";
import { DictamenService } from "../../service/DictamenService";
import { obtenerRecomendacionesPorSolicitud, obtenerRecomendacionPorId } from "../../service/RecomendacionService";
import { ManualLineamientosDictamenService } from "../../service/ManualLineamientosDictamenService";
import { jsPDF } from "jspdf";
import "./DictamenComponent.css";

export const DictamenComponent = () => {
  const { recomendacionId } = useParams();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [recomendacion, setRecomendacion] = useState(null);
  const [lineamientosDisponibles, setLineamientosDisponibles] = useState([]);
  const [lineamientosSeleccionados, setLineamientosSeleccionados] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [busquedaLineamientos, setBusquedaLineamientos] = useState("");
  const [errorCarga, setErrorCarga] = useState(null);

  // Estado del formulario
  const [formData, setFormData] = useState({
    lugar: "Instituto Tecnológico de Chilpancingo",
    fechaDictamen: new Date().toISOString().split('T')[0],
    numeroDictamen: "",
    folio: "",
    decisionFinal: "",
    referencia: "",
    directorAId: "",
    recomendacionId: parseInt(recomendacionId)
  });

  useEffect(() => {
    cargarDatosIniciales();
  }, [recomendacionId]);


    const cargarDatosIniciales = async () => {
        setLoading(true);
        setErrorCarga(null);
        try {
            console.log('=== INICIANDO CARGA DE DATOS ===');
            console.log('Recomendacion ID:', recomendacionId);

            if (!recomendacionId) {
                throw new Error('No se proporcionó un ID de recomendación válido');
            }

            let recomendacionData = null;
            let metodoUsado = '';

            // Intentar diferentes métodos para cargar la recomendación
            try {
                // Método 1: Por ID directo
                console.log('Intentando método 1: Por ID directo...');
                const response = await obtenerRecomendacionPorId(recomendacionId);
                if (response.data) {
                    recomendacionData = response.data;
                    metodoUsado = 'ID directo';
                }
            } catch (error) {
                console.log('Método 1 falló:', error.message);
            }

            if (!recomendacionData) {
                try {
                    // Método 2: Por solicitud (compatibilidad)
                    console.log('Intentando método 2: Por solicitud...');
                    const response = await obtenerRecomendacionesPorSolicitud(recomendacionId);
                    const recomendaciones = response.data || [];
                    if (recomendaciones.length > 0) {
                        recomendacionData = recomendaciones[0];
                        metodoUsado = 'Por solicitud';
                    }
                } catch (error) {
                    console.log('Método 2 falló:', error.message);
                }
            }

            if (!recomendacionData) {
                throw new Error(`No se pudo cargar la recomendación con ID ${recomendacionId}. Verifica que exista en el sistema.`);
            }

            console.log(`Recomendación cargada exitosamente (método: ${metodoUsado}):`, recomendacionData);

            // Resto del código...
            setRecomendacion(recomendacionData);

            const folio = `DICT-${new Date().getFullYear()}-${String(recomendacionData.numeroRecomendacion).padStart(3, '0')}`;
            const numeroDictamen = `${new Date().getFullYear()}${String(recomendacionData.numeroRecomendacion).padStart(3, '0')}`;

            setFormData(prev => ({
                ...prev,
                folio,
                numeroDictamen,
                referencia: `Solicitud ${recomendacionData.solicitudFolio} - ${recomendacionData.asunto}`
            }));

            await cargarRecursosAdicionales();

        } catch (error) {
            console.error('Error general al cargar datos:', error);
            setErrorCarga(error.message);
        } finally {
            setLoading(false);
        }
    };

/*
  const cargarDatosIniciales = async () => {
    setLoading(true);
    setErrorCarga(null);
    try {
      console.log('=== INICIANDO CARGA DE DATOS ===');
      console.log('Recomendacion ID:', recomendacionId);

      // 1. Cargar datos de la recomendación
      console.log('1. Cargando recomendación...');
      const recomendacionResponse = await obtenerRecomendacionesPorSolicitud(recomendacionId);
      const recomendaciones = recomendacionResponse.data || [];
      console.log('Respuesta recomendación:', recomendaciones);
      
      if (recomendaciones.length < 0) {
        throw new Error('No se encontró la recomendación');
      }

      const recomendacionData = recomendaciones[0];
      console.log('Datos de la recomendación:', recomendacionData);
      setRecomendacion(recomendacionData);

      // 2. Generar datos automáticos
      const folio = `DICT-${new Date().getFullYear()}-${String(recomendacionData.numeroRecomendacion).padStart(3, '0')}`;
      const numeroDictamen = `${new Date().getFullYear()}${String(recomendacionData.numeroRecomendacion).padStart(3, '0')}`;
      
      setFormData(prev => ({
        ...prev,
        folio,
        numeroDictamen,
        referencia: `Solicitud ${recomendacionData.solicitudFolio} - ${recomendacionData.asunto}`
      }));

      // 3. Cargar recursos adicionales
      console.log('3. Cargando recursos adicionales...');
      await cargarRecursosAdicionales();

      console.log('=== CARGA COMPLETADA EXITOSAMENTE ===');

    } catch (error) {
      console.error('Error general al cargar datos:', error);
      setErrorCarga(error.message);
    } finally {
      setLoading(false);
    }
  };
*/
  const cargarRecursosAdicionales = async () => {
    try {
      // Cargar lineamientos disponibles
      console.log('3.1. Cargando lineamientos...');
      const lineamientosResponse = await DictamenService.obtenerLineamientosDisponibles();
      console.log('Respuesta completa de lineamientos:', lineamientosResponse);
      
      const lineamientosData = lineamientosResponse.data || [];
      console.log('Lineamientos obtenidos:', lineamientosData);
      console.log('Cantidad de lineamientos:', lineamientosData.length);
      
      if (lineamientosData.length === 0) {
        console.warn('No se encontraron lineamientos');
      }
      
      setLineamientosDisponibles(lineamientosData);

      // Cargar empleados
      console.log('3.2. Cargando empleados...');
      const empleadosResponse = await DictamenService.obtenerEmpleados();
      const empleadosData = empleadosResponse.data || [];
      console.log('Empleados obtenidos:', empleadosData);
      setEmpleados(empleadosData);

    } catch (error) {
      console.error('Error en carga de recursos:', error);
      if (error.response) {
        console.error('Response error:', error.response);
        console.error('Status:', error.response.status);
        console.error('Data:', error.response.data);
      }
      throw error;
    }
  };

  // Filtrar lineamientos por búsqueda
  const lineamientosFiltrados = lineamientosDisponibles.filter(lineamiento =>
    lineamiento.subCapitulo?.toLowerCase().includes(busquedaLineamientos.toLowerCase()) ||
    lineamiento.descripcion?.toLowerCase().includes(busquedaLineamientos.toLowerCase())
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLineamientoChange = (lineamientoId, isChecked) => {
    if (isChecked) {
      // Agregar lineamiento
      const lineamiento = lineamientosDisponibles.find(l => l.id === lineamientoId);
      if (lineamiento && !lineamientosSeleccionados.some(l => l.id === lineamientoId)) {
        setLineamientosSeleccionados(prev => [...prev, lineamiento]);
      }
    } else {
      // Quitar lineamiento
      setLineamientosSeleccionados(prev => 
        prev.filter(l => l.id !== lineamientoId)
      );
    }
  };

  const quitarLineamiento = (lineamientoId) => {
    setLineamientosSeleccionados(prev => 
      prev.filter(l => l.id !== lineamientoId)
    );
  };

  const agregarTodosLineamientos = () => {
    const noSeleccionados = lineamientosDisponibles.filter(
      lineamiento => !lineamientosSeleccionados.some(l => l.id === lineamiento.id)
    );
    setLineamientosSeleccionados(prev => [...prev, ...noSeleccionados]);
  };

  const quitarTodosLineamientos = () => {
    setLineamientosSeleccionados([]);
  };

  const reintentarCarga = async () => {
    setErrorCarga(null);
    await cargarDatosIniciales();
  };

  const generarFolioAutomatico = () => {
    if (!recomendacion) return;
    const folio = `DICT-${new Date().getFullYear()}-${String(recomendacion.numeroRecomendacion).padStart(3, '0')}`;
    setFormData(prev => ({ ...prev, folio }));
  };

  const generarPDF = () => {
    if (!recomendacion) return;

    const doc = new jsPDF();
    let yPosition = 20;

    // Encabezado SEP
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text("SEP", 105, yPosition, { align: "center" });
    yPosition += 5;
    doc.text("SECRETARÍA DE EDUCACIÓN PÚBLICA", 105, yPosition, { align: "center" });
    yPosition += 5;
    doc.text("TECNOLÓGICO NACIONAL DE MÉXICO", 105, yPosition, { align: "center" });
    yPosition += 10;

    // Título
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text("ANEXO XLVI. DICTAMEN OFICIAL", 105, yPosition, { align: "center" });
    yPosition += 15;

    // Instituto
    doc.setFont(undefined, 'normal');
    doc.text(`Instituto: ${formData.lugar || "Instituto Tecnológico de Chilpancingo"}`, 20, yPosition);
    yPosition += 6;
    doc.text(`Lugar y fecha: ${formData.lugar || "Chilpancingo, Gro."}, ${new Date(formData.fechaDictamen).toLocaleDateString()}`, 20, yPosition);
    yPosition += 6;
    doc.text(`Dictamen No.: ${formData.numeroDictamen}`, 20, yPosition);
    yPosition += 15;

    // Línea separadora
    doc.line(20, yPosition, 190, yPosition);
    yPosition += 10;

    // Destinatario
    doc.text("C. ______", 20, yPosition);
    yPosition += 6;
    doc.text("Subdirector(a) Académico(a) o su equivalente en los Institutos Tecnológicos Descentralizados", 20, yPosition);
    yPosition += 6;
    doc.text("PRESENTE", 20, yPosition);
    yPosition += 10;

    // Contenido del dictamen
    const interesado = recomendacion.nombreAlumno || "el interesado";
    const decision = formData.decisionFinal === "SE AUTORIZA" ? "SE AUTORIZA" : 
                    formData.decisionFinal === "NO SE AUTORIZA" ? "NO SE AUTORIZA" : 
                    "SE AUTORIZA POR UNICA OCASIÓN";

    const contenido = `Por este conducto y atendiendo la recomendación del Comité Académico comunico a usted, que (${decision}) la solicitud de ${interesado} con referencia a ${formData.referencia}.`;
    
    const contenidoLines = doc.splitTextToSize(contenido, 170);
    doc.text(contenidoLines, 20, yPosition);
    yPosition += (contenidoLines.length * 6) + 10;

    doc.text("Sin otro particular por el momento, quedo de Usted.", 20, yPosition);
    yPosition += 15;

    // Despedida
    doc.text("ATENTAMENTE", 20, yPosition);
    yPosition += 20;

    // Firma del director
    const director = empleados.find(e => e.id == formData.directorAId);
    doc.text("Director(a) del Instituto", 20, yPosition);
    if (director) {
      yPosition += 6;
      doc.text(director.nombreEmpleado, 20, yPosition);
    }
    yPosition += 15;

    // Copias
    doc.text("c.c.p. Interesado", 20, yPosition);
    yPosition += 6;
    doc.text("c.c.p. Archivo.", 20, yPosition);
    yPosition += 10;

    // Lineamientos aplicados (si existen)
    if (lineamientosSeleccionados.length > 0) {
      doc.text("Lineamientos aplicados:", 20, yPosition);
      yPosition += 10;
      
      doc.setFontSize(8);
      lineamientosSeleccionados.forEach((lineamiento, index) => {
        if (yPosition > 250) {
          doc.addPage();
          yPosition = 20;
        }
        
        doc.text(`${index + 1}. ${lineamiento.subCapitulo}`, 25, yPosition);
        yPosition += 4;
        
        const descLines = doc.splitTextToSize(lineamiento.descripcion, 160);
        doc.text(descLines, 30, yPosition);
        yPosition += (descLines.length * 4) + 2;
      });
    }

    // Pie de página
    const totalPages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(6);
      doc.text("MANUAL DE LINEAMIENTOS ACADÉMICO-ADMINISTRATIVOS DEL TECNM", 105, 290, { align: "center" });
      doc.text("243", 190, 290, { align: "right" });
    }

    doc.save(`Dictamen-${formData.folio}.pdf`);
  };


  /*
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validaciones básicas
        if (!formData.decisionFinal) {
            alert('Por favor selecciona una decisión final');
            return;
        }

        if (!formData.directorAId) {
            alert('Por favor selecciona un director');
            return;
        }

        setSaving(true);

        try {
            // Versión simplificada - solo campos esenciales
            const dictamenData = {
                folio: formData.folio,
                desicionFinal: formData.decisionFinal,
                referencia: formData.referencia,
                directorAId: parseInt(formData.directorAId), // Enviar solo el ID
                recomendacionId: parseInt(recomendacionId)
            };

            console.log('Enviando datos del dictamen (simplificado):', dictamenData);

            // Crear el dictamen
            const dictamenGuardado = await DictamenService.crearDictamen(dictamenData);
            console.log('Dictamen guardado:', dictamenGuardado);

            // ... resto del código para lineamientos

        } catch (error) {
            console.error('Error al guardar dictamen:', error);
            alert('Error al guardar el dictamen: ' + (error.response?.data?.message || error.message));
        } finally {
            setSaving(false);
        }
    };
*/
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validaciones básicas
        if (!formData.decisionFinal) {
            alert('Por favor selecciona una decisión final');
            return;
        }

        if (!formData.directorAId) {
            alert('Por favor selecciona un director');
            return;
        }

        setSaving(true);

        try {
            // Estructura CORRECTA para el backend
            const dictamenData = {
                folio: formData.folio,
                desicionFinal: formData.decisionFinal,
                referencia: formData.referencia,
                directorAId: parseInt(formData.directorAId), // Solo el ID
                recomendacionId: parseInt(recomendacionId),   // Solo el ID
                fechaDictamen: new Date(formData.fechaDictamen).toISOString(),
                numeroDictamen: formData.numeroDictamen,
                lugar: formData.lugar
            };

            console.log('Enviando datos del dictamen:', dictamenData);
            console.log('JSON enviado:', JSON.stringify(dictamenData, null, 2));

            // Crear el dictamen
            const dictamenGuardado = await DictamenService.crearDictamen(dictamenData);
            console.log('Dictamen guardado:', dictamenGuardado);

            // Crear relaciones con lineamientos seleccionados
            if (dictamenGuardado && dictamenGuardado.id && lineamientosSeleccionados.length > 0) {
                console.log('Creando relaciones con lineamientos...');

                const promesasLineamientos = lineamientosSeleccionados.map(lineamiento =>
                    ManualLineamientosDictamenService.agregarLineamientoADictamen(
                        dictamenGuardado.id,
                        lineamiento.id
                    )
                );

                await Promise.all(promesasLineamientos);
                console.log('Todos los lineamientos agregados correctamente');
            }

            alert('Dictamen creado correctamente');

            // Redirigir a la página anterior
            navigate(-1);

        } catch (error) {
            console.error('Error al guardar dictamen:', error);
            console.error('Detalles del error:', error.response?.data);
            alert('Error al guardar el dictamen: ' + (error.response?.data?.message || error.message));
        } finally {
            setSaving(false);
        }
    };
  if (loading) {
    return (
      <div className="dictamen-container">
        <div className="loading-text">
          <div className="loading-spinner"></div>
          Cargando datos del dictamen...
        </div>
      </div>
    );
  }

  if (errorCarga) {
    return (
      <div className="dictamen-container">
        <div className="error-state">
          <AlertCircle size={48} />
          <h3>Error al cargar los datos</h3>
          <p>{errorCarga}</p>
          <div className="error-actions">
            <button onClick={reintentarCarga} className="btn btn-primary">
              Reintentar
            </button>
            <button onClick={() => navigate(-1)} className="btn btn-secondary">
              <ArrowLeft size={16} />
              Regresar
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!recomendacion) {
    return (
      <div className="dictamen-container">
        <div className="error-state">
          <h3>No se encontró la recomendación</h3>
          <button onClick={() => navigate(-1)} className="btn btn-secondary">
            <ArrowLeft size={16} />
            Regresar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dictamen-container">
      {/* Header */}
      <div className="dictamen-header">
        <button 
          className="btn btn-secondary"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={20} />
          Regresar
        </button>
        <h2>
          <FileText size={32} />
          Nuevo Dictamen
        </h2>
        <div className="header-actions">
          <button
            className="btn btn-export"
            onClick={generarPDF}
            disabled={!formData.decisionFinal}
          >
            <Download size={20} />
            Generar PDF
          </button>
        </div>
      </div>

      {/* Información de la recomendación */}
      <div className="info-card">
        <h3>Información de la Recomendación</h3>
        <div className="info-grid">
          <div className="info-item">
            <strong>Folio Recomendación:</strong>
            <span>{recomendacion.folio}</span>
          </div>
          <div className="info-item">
            <strong>Solicitud:</strong>
            <span>{recomendacion.solicitudFolio}</span>
          </div>
          <div className="info-item">
            <strong>Alumno:</strong>
            <span>{recomendacion.nombreAlumno}</span>
          </div>
          <div className="info-item">
            <strong>Asunto:</strong>
            <span>{recomendacion.asunto}</span>
          </div>
          <div className="info-item">
            <strong>Decisión Comité:</strong>
            <span className={`badge ${recomendacion.seRecomienda ? 'badge-success' : 'badge-danger'}`}>
              {recomendacion.seRecomienda ? 'SE RECOMIENDA' : 'NO SE RECOMIENDA'}
            </span>
          </div>
        </div>
      </div>

      {/* Formulario del Dictamen */}
      <form onSubmit={handleSubmit} className="dictamen-form">
        <div className="form-grid">
          {/* Columna 1 */}
          <div className="form-column">
            <div className="form-group">
              <label>Lugar *</label>
              <input
                type="text"
                name="lugar"
                value={formData.lugar}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Fecha del Dictamen *</label>
              <input
                type="date"
                name="fechaDictamen"
                value={formData.fechaDictamen}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Número de Dictamen *</label>
              <input
                type="text"
                name="numeroDictamen"
                value={formData.numeroDictamen}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Folio *</label>
              <div className="input-with-button">
                <input
                  type="text"
                  name="folio"
                  value={formData.folio}
                  onChange={handleInputChange}
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={generarFolioAutomatico}
                >
                  <Plus size={16} />
                  Auto
                </button>
              </div>
            </div>
          </div>

          {/* Columna 2 */}
          <div className="form-column">
            <div className="form-group">
              <label>Decisión Final *</label>
              <select
                name="decisionFinal"
                value={formData.decisionFinal}
                onChange={handleInputChange}
                required
              >
                <option value="">Seleccionar decisión</option>
                <option value="SE AUTORIZA">SE AUTORIZA</option>
                <option value="NO SE AUTORIZA">NO SE AUTORIZA</option>
                <option value="SE AUTORIZA POR UNICA OCASIÓN">SE AUTORIZA POR ÚNICA OCASIÓN</option>
              </select>
            </div>

            <div className="form-group">
              <label>Referencia *</label>
              <textarea
                name="referencia"
                value={formData.referencia}
                onChange={handleInputChange}
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label>Director(a) *</label>
              <select
                name="directorAId"
                value={formData.directorAId}
                onChange={handleInputChange}
                required
              >
                <option value="">Seleccionar director</option>
                {empleados.map(empleado => (
                  <option key={empleado.idEmpleado} value={empleado.idEmpleado}>
                    {empleado.nombreEmpleado} - {empleado.claveEmpleado}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Lineamientos - CON MEJOR DEBUGGING */}
        <div className="lineamientos-section">
          <div className="section-header">
            <h3>
              <BookOpen size={20} />
              Lineamientos Aplicados
              <span className="badge">{lineamientosSeleccionados.length}</span>
            </h3>
            <div className="section-actions">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={agregarTodosLineamientos}
                disabled={lineamientosDisponibles.length === 0}
              >
                <Plus size={14} />
                Seleccionar Todos
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={quitarTodosLineamientos}
                disabled={lineamientosSeleccionados.length === 0}
              >
                <Trash2 size={14} />
                Quitar Todos
              </button>
            </div>
          </div>

          {/* Debug info */}
          <div className="debug-info">
            <small>
              Lineamientos disponibles: {lineamientosDisponibles.length} | 
              Filtrados: {lineamientosFiltrados.length} | 
              Seleccionados: {lineamientosSeleccionados.length}
            </small>
          </div>
          
          <div className="lineamientos-grid">
            {/* Lineamientos Disponibles */}
            <div className="lineamientos-disponibles">
              <div className="lineamientos-header">
                <h4>Lineamientos Disponibles ({lineamientosFiltrados.length})</h4>
                <div className="search-box">
                  <Search size={16} />
                  <input
                    type="text"
                    placeholder="Buscar lineamientos..."
                    value={busquedaLineamientos}
                    onChange={(e) => setBusquedaLineamientos(e.target.value)}
                  />
                </div>
              </div>
              
              {lineamientosDisponibles.length === 0 ? (
                <div className="empty-state">
                  <AlertCircle size={32} />
                  <p>No hay lineamientos disponibles</p>
                  <small>Verifica que el endpoint /api/manual-lineamientos esté funcionando</small>
                  <button 
                    type="button" 
                    className="btn btn-link"
                    onClick={reintentarCarga}
                  >
                    Reintentar carga
                  </button>
                </div>
              ) : (
                <div className="lineamientos-list">
                  {lineamientosFiltrados.map(lineamiento => (
                    <div key={lineamiento.id} className="lineamiento-item">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={lineamientosSeleccionados.some(l => l.id === lineamiento.id)}
                          onChange={(e) => handleLineamientoChange(lineamiento.id, e.target.checked)}
                        />
                        <div className="lineamiento-info">
                          <strong className="lineamiento-titulo">
                            {lineamiento.subCapitulo}
                          </strong>
                          <span className="lineamiento-desc">
                            {lineamiento.descripcion}
                          </span>
                        </div>
                      </label>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Lineamientos Seleccionados */}
            <div className="lineamientos-seleccionados">
              <h4>Lineamientos Seleccionados ({lineamientosSeleccionados.length})</h4>
              
              {lineamientosSeleccionados.length === 0 ? (
                <div className="empty-state">
                  <FileText size={32} />
                  <p>No hay lineamientos seleccionados</p>
                  <small>Selecciona lineamientos de la lista de la izquierda</small>
                </div>
              ) : (
                <div className="selected-list">
                  {lineamientosSeleccionados.map(lineamiento => (
                    <div key={lineamiento.id} className="selected-item">
                      <div className="selected-info">
                        <strong>{lineamiento.subCapitulo}</strong>
                        <span>{lineamiento.descripcion}</span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => quitarLineamiento(lineamiento.id)}
                        title="Quitar lineamiento"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate(-1)}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={saving}
          >
            {saving ? (
              <>
                <div className="loading-spinner-small"></div>
                Guardando...
              </>
            ) : (
              <>
                <Save size={16} />
                Guardar Dictamen
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DictamenComponent;



{/* 
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  Save, 
  Download, 
  ArrowLeft, 
  FileText, 
  User, 
  BookOpen,
  CheckCircle,
  XCircle,
  Plus,
  Trash2
} from "lucide-react";
import { DictamenService } from "../../service/DictamenService";
//import { RecomendacionService } from "../../service/RecomendacionService";
import { 
  obtenerRecomendacionesPorSolicitud 
} from "../../service/RecomendacionService";
import { ManualLineamientosDictamenService } from "../../service/ManualLineamientosDictamenService";
import { jsPDF } from "jspdf";
import "./DictamenComponent.css";

export const DictamenComponent = () => {
  const { recomendacionId } = useParams();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [recomendacion, setRecomendacion] = useState(null);
  const [lineamientosDisponibles, setLineamientosDisponibles] = useState([]);
  const [lineamientosSeleccionados, setLineamientosSeleccionados] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [dictamenExistente, setDictamenExistente] = useState(null);

  // Estado del formulario
  const [formData, setFormData] = useState({
    lugar: "Instituto Tecnológico de Chilpancingo",
    fechaDictamen: new Date().toISOString().split('T')[0],
    numeroDictamen: "",
    folio: "",
    decisionFinal: "",
    referencia: "",
    directorAId: "",
    recomendacionId: recomendacionId
  });

  useEffect(() => {
    cargarDatosIniciales();
  }, [recomendacionId]);

  const cargarDatosIniciales = async () => {
    setLoading(true);
    try {
      // Cargar datos de la recomendación
        const recomendacionResponse = await obtenerRecomendacionesPorSolicitud(
            recomendacionId.split('/').pop()
        );
      /*
      const recomendacionResponse = await RecomendacionService.obtenerRecomendacionesPorSolicitud(
        recomendacionId.split('/').pop() // En caso de que venga con ruta completa
      );
      *
      const recomendaciones = recomendacionResponse.data || [];
      if (recomendaciones.length > 0) {
        setRecomendacion(recomendaciones[0]);
        
        // Generar folio automático
        const folio = `DICT-${new Date().getFullYear()}-${String(recomendaciones[0].numeroRecomendacion).padStart(3, '0')}`;
        const numeroDictamen = `${new Date().getFullYear()}${String(recomendaciones[0].numeroRecomendacion).padStart(3, '0')}`;
        
        setFormData(prev => ({
          ...prev,
          folio,
          numeroDictamen,
          referencia: `Solicitud ${recomendaciones[0].solicitudFolio} - ${recomendaciones[0].asunto}`
        }));
      }

      // Cargar lineamientos disponibles
      const lineamientosResponse = await DictamenService.obtenerLineamientosDisponibles();
      setLineamientosDisponibles(lineamientosResponse.data || []);

      // Cargar empleados
      const empleadosResponse = await DictamenService.obtenerEmpleados();
      setEmpleados(empleadosResponse.data || []);

      // Verificar si ya existe un dictamen para esta recomendación
      try {
        const dictamenExistente = await DictamenService.obtenerDictamenPorRecomendacion(recomendacionId);
        if (dictamenExistente) {
          setDictamenExistente(dictamenExistente);
          setFormData(prev => ({ ...prev, ...dictamenExistente }));
          
          // Cargar lineamientos del dictamen existente
          const lineamientosDictamen = await ManualLineamientosDictamenService.obtenerLineamientosPorDictamen(dictamenExistente.id);
          setLineamientosSeleccionados(lineamientosDictamen || []);
        }
      } catch (error) {
        // No existe dictamen, continuar
        console.log('No existe dictamen previo');
      }

    } catch (error) {
      console.error('Error al cargar datos:', error);
      alert('Error al cargar los datos necesarios');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLineamientoChange = (lineamientoId) => {
    setLineamientosSeleccionados(prev => {
      const existe = prev.find(l => l.id === lineamientoId);
      if (existe) {
        return prev.filter(l => l.id !== lineamientoId);
      } else {
        const lineamiento = lineamientosDisponibles.find(l => l.id === lineamientoId);
        return [...prev, lineamiento];
      }
    });
  };

  const quitarLineamiento = (lineamientoId) => {
    setLineamientosSeleccionados(prev => 
      prev.filter(l => l.id !== lineamientoId)
    );
  };

  const generarFolioAutomatico = () => {
    if (!recomendacion) return;
    const folio = `DICT-${new Date().getFullYear()}-${String(recomendacion.numeroRecomendacion).padStart(3, '0')}`;
    setFormData(prev => ({ ...prev, folio }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const dictamenData = {
        ...formData,
        fechaDictamen: new Date(formData.fechaDictamen).toISOString(),
        directorA: { id: formData.directorAId }
      };

      let dictamenGuardado;
      if (dictamenExistente) {
        dictamenGuardado = await DictamenService.actualizarDictamen(dictamenExistente.id, dictamenData);
      } else {
        dictamenGuardado = await DictamenService.crearDictamen(dictamenData);
      }

      // Guardar relaciones con lineamientos
      if (dictamenGuardado && dictamenGuardado.id) {
        // Primero eliminar relaciones existentes si estamos actualizando
        if (dictamenExistente) {
          // Aquí podrías implementar la eliminación de relaciones existentes
        }

        // Crear nuevas relaciones
        for (const lineamiento of lineamientosSeleccionados) {
          try {
            await ManualLineamientosDictamenService.agregarLineamientoADictamen(
              dictamenGuardado.id, 
              lineamiento.id
            );
          } catch (error) {
            console.error('Error al agregar lineamiento:', error);
          }
        }
      }

      alert(dictamenExistente ? 'Dictamen actualizado correctamente' : 'Dictamen creado correctamente');
      setDictamenExistente(dictamenGuardado);

    } catch (error) {
      console.error('Error al guardar dictamen:', error);
      alert('Error al guardar el dictamen');
    } finally {
      setSaving(false);
    }
  };

  const generarPDF = () => {
    if (!recomendacion) return;

    const doc = new jsPDF();
    let yPosition = 20;

    // Encabezado SEP
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text("SEP", 105, yPosition, { align: "center" });
    yPosition += 5;
    doc.text("SECRETARÍA DE EDUCACIÓN PÚBLICA", 105, yPosition, { align: "center" });
    yPosition += 5;
    doc.text("TECNOLÓGICO NACIONAL DE MÉXICO", 105, yPosition, { align: "center" });
    yPosition += 10;

    // Título
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text("ANEXO XLVI. DICTAMEN OFICIAL", 105, yPosition, { align: "center" });
    yPosition += 15;

    // Instituto
    doc.setFont(undefined, 'normal');
    doc.text(`Instituto: ${formData.lugar || "Instituto Tecnológico de Chilpancingo"}`, 20, yPosition);
    yPosition += 6;
    doc.text(`Lugar y fecha: ${formData.lugar || "Chilpancingo, Gro."}, ${new Date(formData.fechaDictamen).toLocaleDateString()}`, 20, yPosition);
    yPosition += 6;
    doc.text(`Dictamen No.: ${formData.numeroDictamen}`, 20, yPosition);
    yPosition += 15;

    // Línea separadora
    doc.line(20, yPosition, 190, yPosition);
    yPosition += 10;

    // Destinatario
    doc.text("C. ______", 20, yPosition);
    yPosition += 6;
    doc.text("Subdirector(a) Académico(a) o su equivalente en los Institutos Tecnológicos Descentralizados", 20, yPosition);
    yPosition += 6;
    doc.text("PRESENTE", 20, yPosition);
    yPosition += 10;

    // Contenido del dictamen
    const interesado = recomendacion.solicitud?.alumno?.nombreAlumno || "el interesado";
    const decision = formData.decisionFinal === "SE AUTORIZA" ? "SE AUTORIZA" : 
                    formData.decisionFinal === "NO SE AUTORIZA" ? "NO SE AUTORIZA" : 
                    "SE AUTORIZA POR UNICA OCASIÓN";

    const contenido = `Por este conducto y atendiendo la recomendación del Comité Académico comunico a usted, que (${decision}) la solicitud de ${interesado} con referencia a ${formData.referencia}.`;
    
    const contenidoLines = doc.splitTextToSize(contenido, 170);
    doc.text(contenidoLines, 20, yPosition);
    yPosition += (contenidoLines.length * 6) + 10;

    doc.text("Sin otro particular por el momento, quedo de Usted.", 20, yPosition);
    yPosition += 15;

    // Despedida
    doc.text("ATENTAMENTE", 20, yPosition);
    yPosition += 20;

    // Firma del director
    const director = empleados.find(e => e.id == formData.directorAId);
    doc.text("Director(a) del Instituto", 20, yPosition);
    if (director) {
      yPosition += 6;
      doc.text(director.nombreEmpleado, 20, yPosition);
    }
    yPosition += 15;

    // Copias
    doc.text("c.c.p. Interesado", 20, yPosition);
    yPosition += 6;
    doc.text("c.c.p. Archivo.", 20, yPosition);
    yPosition += 10;

    // Lineamientos aplicados (si existen)
    if (lineamientosSeleccionados.length > 0) {
      doc.text("Lineamientos aplicados:", 20, yPosition);
      yPosition += 10;
      
      doc.setFontSize(8);
      lineamientosSeleccionados.forEach((lineamiento, index) => {
        if (yPosition > 250) {
          doc.addPage();
          yPosition = 20;
        }
        
        doc.text(`${index + 1}. ${lineamiento.subCapitulo}`, 25, yPosition);
        yPosition += 4;
        
        const descLines = doc.splitTextToSize(lineamiento.descripcion, 160);
        doc.text(descLines, 30, yPosition);
        yPosition += (descLines.length * 4) + 2;
      });
    }

    // Pie de página
    const totalPages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(6);
      doc.text("MANUAL DE LINEAMIENTOS ACADÉMICO-ADMINISTRATIVOS DEL TECNM", 105, 290, { align: "center" });
      doc.text("243", 190, 290, { align: "right" });
    }

    doc.save(`Dictamen-${formData.folio}.pdf`);
  };

  if (loading) {
    return (
      <div className="dictamen-container">
        <div className="loading-text">
          <div className="loading-spinner"></div>
          Cargando datos del dictamen...
        </div>
      </div>
    );
  }

  if (!recomendacion) {
    return (
      <div className="dictamen-container">
        <div className="error-state">
          <h3>No se encontró la recomendación</h3>
          <button onClick={() => navigate(-1)} className="btn btn-secondary">
            <ArrowLeft size={16} />
            Regresar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dictamen-container">
      {/* Header *
      <div className="dictamen-header">
        <button 
          className="btn btn-secondary"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={20} />
          Regresar
        </button>
        <h2>
          <FileText size={32} />
          {dictamenExistente ? 'Editar Dictamen' : 'Nuevo Dictamen'}
        </h2>
        <div className="header-actions">
          <button
            className="btn btn-export"
            onClick={generarPDF}
            disabled={!formData.decisionFinal}
          >
            <Download size={20} />
            Generar PDF
          </button>
        </div>
      </div>

      {/* Información de la recomendación *
      <div className="info-card">
        <h3>Información de la Recomendación</h3>
        <div className="info-grid">
          <div className="info-item">
            <strong>Folio Recomendación:</strong>
            <span>{recomendacion.folio}</span>
          </div>
          <div className="info-item">
            <strong>Solicitud:</strong>
            <span>{recomendacion.solicitudFolio}</span>
          </div>
          <div className="info-item">
            <strong>Alumno:</strong>
            <span>{recomendacion.nombreAlumno}</span>
          </div>
          <div className="info-item">
            <strong>Asunto:</strong>
            <span>{recomendacion.asunto}</span>
          </div>
          <div className="info-item">
            <strong>Decisión Comité:</strong>
            <span className={`badge ${recomendacion.seRecomienda ? 'badge-success' : 'badge-danger'}`}>
              {recomendacion.seRecomienda ? 'SE RECOMIENDA' : 'NO SE RECOMIENDA'}
            </span>
          </div>
        </div>
      </div>

      {/* Formulario del Dictamen 
      <form onSubmit={handleSubmit} className="dictamen-form">
        <div className="form-grid">
          {/* Columna 1 *
          <div className="form-column">
            <div className="form-group">
              <label>Lugar *</label>
              <input
                type="text"
                name="lugar"
                value={formData.lugar}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Fecha del Dictamen *</label>
              <input
                type="date"
                name="fechaDictamen"
                value={formData.fechaDictamen}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Número de Dictamen *</label>
              <input
                type="text"
                name="numeroDictamen"
                value={formData.numeroDictamen}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Folio *</label>
              <div className="input-with-button">
                <input
                  type="text"
                  name="folio"
                  value={formData.folio}
                  onChange={handleInputChange}
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={generarFolioAutomatico}
                >
                  <Plus size={16} />
                  Auto
                </button>
              </div>
            </div>
          </div>

          {/* Columna 2 *
          <div className="form-column">
            <div className="form-group">
              <label>Decisión Final *</label>
              <select
                name="decisionFinal"
                value={formData.decisionFinal}
                onChange={handleInputChange}
                required
              >
                <option value="">Seleccionar decisión</option>
                <option value="SE AUTORIZA">SE AUTORIZA</option>
                <option value="NO SE AUTORIZA">NO SE AUTORIZA</option>
                <option value="SE AUTORIZA POR UNICA OCASIÓN">SE AUTORIZA POR ÚNICA OCASIÓN</option>
              </select>
            </div>

            <div className="form-group">
              <label>Referencia *</label>
              <textarea
                name="referencia"
                value={formData.referencia}
                onChange={handleInputChange}
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label>Director(a) *</label>
              <select
                name="directorAId"
                value={formData.directorAId}
                onChange={handleInputChange}
                required
              >
                <option value="">Seleccionar director</option>
                {empleados.map(empleado => (
                  <option key={empleado.id} value={empleado.id}>
                    {empleado.nombreEmpleado} - {empleado.puesto}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Lineamientos *
        <div className="lineamientos-section">
          <h3>
            <BookOpen size={20} />
            Lineamientos Aplicados
            <span className="badge">{lineamientosSeleccionados.length}</span>
          </h3>
          
          <div className="lineamientos-grid">
            <div className="lineamientos-disponibles">
              <h4>Lineamientos Disponibles</h4>
              <div className="lineamientos-list">
                {lineamientosDisponibles.map(lineamiento => (
                  <div key={lineamiento.id} className="lineamiento-item">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={lineamientosSeleccionados.some(l => l.id === lineamiento.id)}
                        onChange={() => handleLineamientoChange(lineamiento.id)}
                      />
                      <div className="lineamiento-info">
                        <strong>{lineamiento.subCapitulo}</strong>
                        <span className="lineamiento-desc">
                          {lineamiento.descripcion.substring(0, 100)}...
                        </span>
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="lineamientos-seleccionados">
              <h4>Lineamientos Seleccionados</h4>
              {lineamientosSeleccionados.length === 0 ? (
                <p className="empty-message">No hay lineamientos seleccionados</p>
              ) : (
                <div className="selected-list">
                  {lineamientosSeleccionados.map(lineamiento => (
                    <div key={lineamiento.id} className="selected-item">
                      <div className="selected-info">
                        <strong>{lineamiento.subCapitulo}</strong>
                        <span>{lineamiento.descripcion.substring(0, 80)}...</span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => quitarLineamiento(lineamiento.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Botones de acción *
        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate(-1)}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={saving}
          >
            {saving ? (
              <>
                <div className="loading-spinner-small"></div>
                Guardando...
              </>
            ) : (
              <>
                <Save size={16} />
                {dictamenExistente ? 'Actualizar' : 'Guardar'} Dictamen
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DictamenComponent;

*/}