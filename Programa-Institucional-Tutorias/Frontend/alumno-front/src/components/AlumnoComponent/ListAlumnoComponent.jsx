import { useEffect, useState } from 'react';
import Papa from 'papaparse';
import { listAlumnos, eliminarAlumno } from '../../services/AlumnoService';
import { listCarreras } from '../../services/CarreraService';
import { useNavigate } from 'react-router-dom';
import './ListAlumnoComponent.css';

export const ListAlumnoComponent = () => {
    const [alumnos, setAlumnos] = useState([]);
    const [carreras, setCarreras] = useState([]);
    const [filtroCarrera, setFiltroCarrera] = useState('');
    const [filtroSexo, setFiltroSexo] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [importReport, setImportReport] = useState(null);
    const [showInstructions, setShowInstructions] = useState(false);
    const [previewRows, setPreviewRows] = useState([]);
    const [headerValid, setHeaderValid] = useState(null); // null = not checked, true/false
    const [previewErrors, setPreviewErrors] = useState([]);
    const navigate = useNavigate();

    // Cargar alumnos y carreras al montar el componente
    useEffect(() => {
        cargarAlumnos();
        cargarCarreras();
    }, []);

    const handleFileChange = (e) => {
        const f = e.target.files && e.target.files[0];
        setSelectedFile(f || null);
        setPreviewRows([]);
        setPreviewErrors([]);
        setHeaderValid(null);
        if (f) {
            // parse first 5 rows to preview and validate headers
            Papa.parse(f, {
                header: true,
                preview: 5,
                skipEmptyLines: true,
                complete: (results) => {
                    const required = [
                        'numeroControl',
                        'nombreAlumno',
                        'apellidosAlumno',
                        'email',
                        'semestre',
                        'idCarrera',
                        'sexo',
                    ];
                    const fields = results.meta && results.meta.fields ? results.meta.fields.map(f => f.trim()) : [];
                    const missing = required.filter(r => !fields.includes(r));
                    if (missing.length > 0) {
                        setHeaderValid(false);
                        setPreviewErrors([`Faltan columnas: ${missing.join(', ')}`]);
                        setPreviewRows(results.data || []);
                    } else {
                        setHeaderValid(true);
                        setPreviewRows(results.data || []);
                    }
                },
                error: (err) => {
                    setHeaderValid(false);
                    setPreviewErrors([err.message || String(err)]);
                }
            });
        }
    };

    const handleUpload = async () => {
        if (!selectedFile) return alert('Selecciona un archivo CSV primero');
        setUploading(true);
        const formData = new FormData();
        formData.append('file', selectedFile);
        try {
            const resp = await fetch('http://localhost:8082/api/alumnos/import', {
                method: 'POST',
                body: formData,
            });
            if (!resp.ok) throw new Error('Error en el servidor: ' + resp.statusText);
            const data = await resp.json();
            setImportReport(data);
            // recargar lista para incluir los nuevos guardados
            cargarAlumnos();
            setSelectedFile(null);
            alert('Importación completada');
        } catch (err) {
            console.error('Error importando CSV', err);
            alert('Error importando CSV: ' + (err.message || err));
        } finally {
            setUploading(false);
        }
    };

    // Cuando cambian los filtros, se vuelve a aplicar la búsqueda
    useEffect(() => {
        aplicarFiltros();
    }, [filtroCarrera, filtroSexo]);

    const cargarAlumnos = () => {
        listAlumnos()
            .then((response) => {
                setAlumnos(response.data);
            })
            .catch((error) => {
                console.error("Error fetching alumnos:", error);
            });
    };

    const cargarCarreras = () => {
        listCarreras()
            .then((response) => {
                setCarreras(response.data);
            })
            .catch((error) => {
                console.error("Error fetching carreras:", error);
            });
    };

    const deleteAlumno = (id) => {
        if (window.confirm("¿Estás seguro de eliminar este alumno?")) {
            eliminarAlumno(id)
                .then(() => {
                    alert("Alumno eliminado correctamente");
                    cargarAlumnos();
                })
                .catch(error => console.error("Error eliminando alumno:", error));
        }
    };

    const aplicarFiltros = () => {
        listAlumnos()
            .then((response) => {
                let filtrados = response.data;

                if (filtroCarrera) {
                    filtrados = filtrados.filter(a =>
                        a.idCarrera === parseInt(filtroCarrera)
                    );
                }

                if (filtroSexo) {
                    filtrados = filtrados.filter(a =>
                        a.sexo === filtroSexo
                    );
                }

                setAlumnos(filtrados);
            })
            .catch((error) => {
                console.error("Error al aplicar filtros:", error);
            });
    };

    return (
        <div className="list-alumno-container">
            {/* Encabezado */}
            <div className="list-alumno-header">
                <h2 className="list-alumno-title">Lista de Alumnos</h2>
                <button
                    type="button"
                    className="btn-add-alumno"
                    onClick={() => navigate('/alumnos/formulario')}
                >
                    Nuevo alumno
                </button>
                {/* CSV import UI - seccion diferenciada */}
                <div className="csv-import-card" style={{ border: '1px dashed #cfcfcf', padding: 12, borderRadius: 8, marginLeft: 12, background: '#fafafa', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ minWidth: 260 }}>
                        <strong>Importar Alumnos (CSV)</strong>
                        <div style={{ fontSize: 12, color: '#666', marginTop: 6 }}>Sube un archivo CSV con los datos de los alumnos</div>
                    </div>

                    <div className="csv-upload" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <input
                            id="csvFileInput"
                            type="file"
                            accept=".csv"
                            onChange={handleFileChange}
                            style={{ display: 'none' }}
                        />

                        <label htmlFor="csvFileInput" className="btn-add-alumno" style={{ cursor: 'pointer' }}>
                            Seleccionar archivo
                        </label>

                        <div style={{ minWidth: 220 }}>
                            {selectedFile ? (
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <span style={{ fontSize: 14 }}>{selectedFile.name}</span>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedFile(null)}
                                        style={{ padding: '4px 8px', cursor: 'pointer' }}
                                    >
                                        Quitar
                                    </button>
                                </div>
                            ) : (
                                <span style={{ color: '#666', fontSize: 14 }}>Ningún archivo seleccionado</span>
                            )}
                        </div>

                        <button
                            type="button"
                            className="btn-add-alumno"
                            onClick={handleUpload}
                            disabled={uploading || !selectedFile || headerValid === false}
                            style={{ opacity: (selectedFile && headerValid !== false) ? 1 : 0.6, cursor: (selectedFile && headerValid !== false) ? 'pointer' : 'not-allowed' }}
                        >
                            {uploading ? 'Subiendo...' : 'Importar CSV'}
                        </button>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            <button type="button" className="btn-link" onClick={() => setShowInstructions(true)} style={{ background: 'none', border: 'none', color: '#0a58ca', textDecoration: 'underline', cursor: 'pointer' }}>
                                Ver instrucciones
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filtros */}
            <div className="filters-container">
                <div className="filter-item">
                    <label htmlFor="filtroCarrera">Carrera:</label>
                    <select
                        id="filtroCarrera"
                        value={filtroCarrera}
                        onChange={(e) => setFiltroCarrera(e.target.value)}
                    >
                        <option value="">Todas</option>
                        {carreras.map((carrera) => (
                            <option key={carrera.idCarrera} value={carrera.idCarrera}>
                                {carrera.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="filter-item">
                    <label htmlFor="filtroSexo">Sexo:</label>
                    <select
                        id="filtroSexo"
                        value={filtroSexo}
                        onChange={(e) => setFiltroSexo(e.target.value)}
                    >
                        <option value="">Todos</option>
                        <option value="MASCULINO">Masculino</option>
                        <option value="FEMENINO">Femenino</option>
                    </select>
                </div>
            </div>

            {/* Tabla */}
            <div className="data-table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th># Control</th>
                            <th>Nombre</th>
                            <th>Carrera</th>
                            <th>Sexo</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {alumnos.map((alumno) => (
                            <tr key={alumno.id}>
                                <td>{alumno.numeroControl}</td>
                                <td>{alumno.nombreAlumno} {alumno.apellidosAlumno}</td>
                                <td>{alumno.nombreCarrera || '—'}</td>
                                <td>{alumno.sexo || '—'}</td>
                                <td>
                                    <div className="action-buttons">
                                        <button
                                            className="action-btn btn-update"
                                            onClick={() => navigate(`/alumnos/formulario/editar/${alumno.id}`)}
                                        >
                                            Actualizar
                                        </button>
                                        <button
                                            className="action-btn btn-delete"
                                            onClick={() => deleteAlumno(alumno.id)}
                                        >
                                            Eliminar
                                        </button>
                                        <button
                                            className="action-btn btn-details"
                                            onClick={() => navigate(`/alumnos/detalles/${alumno.id}`)}
                                        >
                                            Ver Detalles
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {alumnos.length === 0 && (
                    <p className="no-results">No hay alumnos que coincidan con los filtros.</p>
                )}
            </div>
            {/* Reporte de importación */}
            {importReport && (
                <div className="import-report" style={{ marginTop: '12px' }}>
                    <h4>Reporte de importación</h4>
                    <p>Guardados: {importReport.saved ?? importReport.savedCount ?? importReport.countSaved}</p>
                    <p>Errores: {importReport.errorsCount ?? importReport.errors?.length ?? 0}</p>
                    {importReport.errors && importReport.errors.length > 0 && (
                        <ul>
                            {importReport.errors.map((e, i) => (
                                <li key={i}>{`Fila ${e.row ?? e.rowNumber ?? '-'}: ${e.message ?? e.msg ?? JSON.stringify(e)}`}</li>
                            ))}
                        </ul>
                    )}
                </div>
            )}

            {/* Preview de CSV (primeras filas) y errores de prevalidación */}
            {selectedFile && (
                <div className="csv-preview" style={{ marginTop: 12, marginLeft: 12, maxWidth: 900 }}>
                    <h5>Previsualización (primeras filas)</h5>
                    {headerValid === false && previewErrors.length > 0 && (
                        <div style={{ color: '#b00020', marginBottom: 8 }}>
                            <strong>Errores de prevalidación:</strong>
                            <ul>
                                {previewErrors.map((err, idx) => (
                                    <li key={idx}>{err}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {previewRows && previewRows.length > 0 ? (
                        <div style={{ overflowX: 'auto', border: '1px solid #eee', borderRadius: 6 }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead style={{ background: '#fafafa' }}>
                                    <tr>
                                        {Object.keys(previewRows[0]).map((h) => (
                                            <th key={h} style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #eee' }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {previewRows.map((row, i) => (
                                        <tr key={i} style={{ borderBottom: '1px solid #f1f1f1' }}>
                                            {Object.keys(row).map((k) => (
                                                <td key={k} style={{ padding: '8px' }}>{row[k]}</td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p style={{ color: '#666' }}>No hay filas para previsualizar.</p>
                    )}
                </div>
            )}

            {/* Modal de instrucciones */}
            {showInstructions && (
                <div
                    className="modal-overlay"
                    style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}
                    onClick={() => setShowInstructions(false)}
                >
                    <div
                        className="modal-content"
                        style={{ background: '#fff', padding: 20, borderRadius: 8, maxWidth: 760, width: '90%', boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ margin: 0 }}>Instrucciones para importar CSV</h3>
                            <button onClick={() => setShowInstructions(false)} style={{ border: 'none', background: 'transparent', fontSize: 18, cursor: 'pointer' }}>✕</button>
                        </div>

                        <div style={{ marginTop: 12, color: '#333' }}>
                            <p>Utiliza el siguiente encabezado EXACTO en la primera fila (sin espacios extra):</p>
                            <pre style={{ background: '#f4f4f4', padding: 10, borderRadius: 4, overflowX: 'auto' }}>numeroControl,nombreAlumno,apellidosAlumno,email,semestre,idCarrera,sexo</pre>

                            <ul>
                                <li><strong>Codificación:</strong> UTF-8 (sin BOM).</li>
                                <li><strong>Delimitador:</strong> coma (<code>,</code>).</li>
                                <li><strong>Campos permitidos vacíos:</strong> <code>semestre</code> y <code>idCarrera</code>.</li>
                                <li><strong>Campo sexo:</strong> use <code>MASCULINO</code> o <code>FEMENINO</code> (se transformará a mayúsculas).</li>
                                <li><strong>Ejemplo de fila:</strong> <code>A001,Juan,Pérez,juan.perez@example.com,3,2,MASCULINO</code></li>
                                <li><strong>Notas:</strong> si <code>idCarrera</code> no existe en la base, la fila será marcada como error en el reporte.</li>
                            </ul>

                            <p style={{ marginTop: 12 }}><strong>Sugerencia:</strong> abre el CSV en un editor de texto y guarda como UTF-8; evita Excel que puede insertar BOM. Si usas Excel, exporta a CSV (UTF-8) desde "Guardar como" o "Exportar".</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ListAlumnoComponent;







/*
import { useEffect, useState } from 'react';
import { listAlumnos } from '../services/AlumnoService';
import '../lista.css'

export const ListAlumnoComponent = () => {
    const [Alumnos, setAlumnos] = useState([]);

    useEffect(() => {
        listAlumnos()
            .then((response) => {
                setAlumnos(response.data);
            })
            .catch((error) => {
                console.error("Error fetching alumnos:", error);
            });
    }, []); 
    return (
        <>
        <div>
            <hr />
            <h2>Lista de Alumnos</h2>
            <a href="/alumnos/formulario" class="btn btn-info">Nuevo alumno</a>
            
            <hr />
            
            <table className="table tabla">
                <thead className="table-dark">
                    <tr>
                        <th>Id del Alumno</th>
                        <th>Nombre del Alumno</th>
                        <th>Apellidos del alumno</th>
                        <th>Correo del alumno</th>
                        <th>ACCIONES</th>
                    </tr>
                </thead>
                <tbody className="table-dark">
                    {Alumnos.map((alumno) => (
                        <tr key={alumno.id}>
                            <td>{alumno.id}</td>
                            <td>{alumno.nombreAlumno}</td>
                            <td>{alumno.apellidoAlumno}</td>
                            <td>{alumno.email}</td>
                            <td>
                                <button type="button" class="btn btn-info">Actualizar</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </>
    );
};

export default ListAlumnoComponent;
*/
