import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    createActividad,
    getActividadById,
    updateActividad
} from "../../services/ActividadService";
import { listCarreras } from "../../services/CarreraService";
import { listSemestres } from "../../services/SemestreService";
import { asignarActividadACarrera } from "../../services/CarreraActividadService";
import { asignarActividadASemestre } from "../../services/SemestreActividadService";
import './ListActividad.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

export const ActividadComponent = () => {
    const { id } = useParams();
    const esEdicion = Boolean(id);
    const navigate = useNavigate();

    const [nombreActividad, setNombreActividad] = useState('');
    const [descripcionActividad, setDescripcionActividad] = useState('');
    const [numeroSemana, setNumeroSemana] = useState('');
    const [fecha, setFecha] = useState('');
    const [carreras, setCarreras] = useState([]);
    const [semestres, setSemestres] = useState([]);
    const [carrerasSeleccionadas, setCarrerasSeleccionadas] = useState([]);
    const [semestresSeleccionados, setSemestresSeleccionados] = useState([]);
    const [semestresMeta, setSemestresMeta] = useState([]); // { idSemestre, numeroSemana, fecha }
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(esEdicion);
    const [errorCarga, setErrorCarga] = useState(null);

    useEffect(() => {
        listCarreras().then(res => setCarreras(res.data)).catch(err => console.error("Error cargando carreras:", err));
        listSemestres().then(res => setSemestres(res.data)).catch(err => console.error("Error cargando semestres:", err));
    }, []);

    useEffect(() => {
        if (esEdicion) {
            setLoading(true);
            getActividadById(id)
                .then((response) => {
                    const a = response.data;
                    setNombreActividad(a.nombreActividad || '');
                    setDescripcionActividad(a.descripcionActividad || '');
                    setNumeroSemana(a.numeroSemana || '');
                    setFecha(a.fecha || '');

                    // ✅ Cargar relaciones
                    
                    if (a.semestresMeta && Array.isArray(a.semestresMeta)) {
                        setSemestresMeta(a.semestresMeta.map(s => ({
                            idSemestre: s.idSemestre || s.semestre?.idSemestre || s.id || s.semestreId,
                            numeroSemana: (s.numeroSemana ?? s.numero_semana ?? a.numeroSemana) || '',
                            fecha: (s.fecha ?? a.fecha) || ''
                        })));
                        setSemestresSeleccionados((a.semestresMeta || []).map(s => s.idSemestre || s.semestre?.idSemestre || s.id || s.semestreId));
                    } else {
                        setSemestresSeleccionados(a.semestresIds || []);
                        // build simple meta from semestresIds using actividad global values
                        setSemestresMeta((a.semestresIds || []).map(id => ({ idSemestre: id, numeroSemana: a.numeroSemana || '', fecha: a.fecha || '' })));
                    }
                    setCarrerasSeleccionadas(a.carrerasIds || []);

                    setLoading(false);
                })
                .catch(error => {
                    console.error("Error obteniendo actividad:", error);
                    setErrorCarga("Error al cargar la actividad para editar.");
                    setLoading(false);
                });
        }
    }, [id, esEdicion]);

    function validaForm() {
        let valid = true;
        const e = { nombreActividad: '', descripcionActividad: '', numeroSemana: '', fecha: '' };

        if (!nombreActividad.trim()) { e.nombreActividad = 'El nombre es requerido'; valid = false; }
        if (!descripcionActividad.trim()) { e.descripcionActividad = 'La descripción es requerida'; valid = false; }
        if (!numeroSemana || isNaN(numeroSemana) || Number(numeroSemana) <= 0) {
            e.numeroSemana = 'El número de semana debe ser positivo';
            valid = false;
        }
        if (!fecha) { e.fecha = 'La fecha es requerida'; valid = false; }

        setErrors(e);
        return valid;
    }

    const toggleCarrera = (idCarrera) => {
        setCarrerasSeleccionadas(prev =>
            prev.includes(idCarrera)
                ? prev.filter(id => id !== idCarrera)
                : [...prev, idCarrera]
        );
    };

    const toggleSemestre = (idSemestre) => {
        setSemestresSeleccionados(prev => {
            const already = prev.includes(idSemestre);
            if (already) {
                // remove
                setSemestresMeta(prevMeta => prevMeta.filter(m => m.idSemestre !== idSemestre));
                return prev.filter(id => id !== idSemestre);
            } else {
                // add with defaults from global fields
                setSemestresMeta(prevMeta => [...prevMeta, { idSemestre, numeroSemana: numeroSemana || '', fecha: fecha || '' }]);
                return [...prev, idSemestre];
            }
        });
    };

    const seleccionarTodasCarreras = () => {
        if (carrerasSeleccionadas.length === carreras.length) {
            setCarrerasSeleccionadas([]);
        } else {
            setCarrerasSeleccionadas(carreras.map(c => c.idCarrera));
        }
    };

    const seleccionarTodosSemestres = () => {
        if (semestresSeleccionados.length === semestres.length) {
            setSemestresSeleccionados([]);
            setSemestresMeta([]);
        } else {
            const ids = semestres.map(s => s.idSemestre);
            setSemestresSeleccionados(ids);
            setSemestresMeta(semestres.map(s => ({ idSemestre: s.idSemestre, numeroSemana: numeroSemana || '', fecha: fecha || '' })));
        }
    };

    const updateSemestreMetaField = (idSemestre, field, value) => {
        setSemestresMeta(prev => prev.map(m => m.idSemestre === idSemestre ? { ...m, [field]: value } : m));
    };


    async function saveOrUpdateActividad(e) {
    e.preventDefault();
    if (!validaForm()) return;

    // 🟢 Construimos el objeto DTO tal como el backend espera
    const actividad = {
        nombreActividad,
        descripcionActividad,
        numeroSemana: parseInt(numeroSemana, 10),
        fecha,
        carrerasIds: carrerasSeleccionadas,     // ✅ relaciones
        semestresIds: semestresSeleccionados,   // compatibilidad
        semestresMeta: semestresMeta.map(m => ({ idSemestre: m.idSemestre, numeroSemana: parseInt(m.numeroSemana || numeroSemana || 0, 10), fecha: m.fecha }))
    };

    try {
        if (esEdicion) {
            await updateActividad(id, actividad);
            alert("✅ Actividad actualizada correctamente.");
        } else {
            await createActividad(actividad);
            alert("✅ Actividad creada correctamente.");
        }

        navigate("/actividades");
    } catch (error) {
        console.error("Error guardando actividad:", error);
        alert("❌ Error al guardar la actividad.");
    }
}

    {/* 
    async function saveOrUpdateActividad(e) {
        e.preventDefault();
        if (!validaForm()) return;

        const actividad = {
            nombreActividad,
            descripcionActividad,
            numeroSemana: parseInt(numeroSemana, 10),
            fecha
        };

        try {
            let actividadCreada;
            if (esEdicion) {
                await updateActividad(id, actividad);
                actividadCreada = { idActividad: id };
            } else {
                const res = await createActividad(actividad);
                actividadCreada = res.data;
            }

            for (const idCarrera of carrerasSeleccionadas) {
                await asignarActividadACarrera(idCarrera, actividadCreada.idActividad);
            }

            for (const idSemestre of semestresSeleccionados) {
                await asignarActividadASemestre(idSemestre, actividadCreada.idActividad);
            }

            alert(`✅ Actividad ${esEdicion ? 'actualizada' : 'creada'} correctamente.`);
            navigate("/actividades");
        } catch (error) {
            console.error("Error guardando actividad:", error);
            alert("❌ Error al guardar o asignar actividad.");
        }
    }
        */}

    if (loading && esEdicion)
        return <div className="form-view-container"><div className="loading-state"><i className="bi bi-arrow-clockwise"></i><p>Cargando datos...</p></div></div>;
    if (errorCarga)
        return <div className="form-view-container"><div className="error-message">{errorCarga}</div></div>;

    return (
        <div className="form-view-container">
            <button type="button" className="btn-back-to-list" onClick={() => navigate('/actividades')}>
                <i className="bi bi-arrow-left-circle-fill"></i> Volver a Lista
            </button>

            <div className="form-card-container">
                <h1 className="form-card-title">
                    <i className={`bi ${esEdicion ? 'bi-pencil-square' : 'bi-calendar-plus-fill'}`}></i>
                    {esEdicion ? "Modificar Actividad" : "Registrar Nueva Actividad"}
                </h1>

                <form onSubmit={saveOrUpdateActividad} noValidate>
                    {/* Nombre */}
                    <div className="form-field-group">
                        <label htmlFor="nombreActividad" className="form-label"><i className="bi bi-card-heading"></i> Nombre</label>
                        <input type="text" id="nombreActividad" className={`form-input ${errors.nombreActividad ? 'is-invalid' : ''}`} value={nombreActividad} onChange={e => setNombreActividad(e.target.value)} />
                        {errors.nombreActividad && <div className="invalid-field-feedback">{errors.nombreActividad}</div>}
                    </div>

                    {/* Semana */}
                    <div className="form-field-group">
                        <label htmlFor="numeroSemana" className="form-label"><i className="bi bi-calendar-week"></i> Semana</label>
                        <input type="number" id="numeroSemana" min="1" className={`form-input ${errors.numeroSemana ? 'is-invalid' : ''}`} value={numeroSemana} onChange={e => setNumeroSemana(e.target.value)} />
                        {errors.numeroSemana && <div className="invalid-field-feedback">{errors.numeroSemana}</div>}
                    </div>

                    {/* Fecha */}
                    <div className="form-field-group">
                        <label htmlFor="fecha" className="form-label"><i className="bi bi-calendar-event"></i> Fecha</label>
                        <input type="date" id="fecha" className={`form-input ${errors.fecha ? 'is-invalid' : ''}`} value={fecha} onChange={e => setFecha(e.target.value)} />
                        {errors.fecha && <div className="invalid-field-feedback">{errors.fecha}</div>}
                    </div>

                    {/* Descripción */}
                    <div className="form-field-group">
                        <label htmlFor="descripcionActividad" className="form-label"><i className="bi bi-text-paragraph"></i> Descripción</label>
                        <textarea id="descripcionActividad" rows={4} className={`form-textarea ${errors.descripcionActividad ? 'is-invalid' : ''}`} value={descripcionActividad} onChange={e => setDescripcionActividad(e.target.value)} />
                        {errors.descripcionActividad && <div className="invalid-field-feedback">{errors.descripcionActividad}</div>}
                    </div>

                    {/* Carreras */}
                    <div className="form-field-group">
                        <label className="form-label"><i className="bi bi-mortarboard"></i> Carreras</label>
                        <div className="checkbox-container">
                            <div className="select-all">
                                <input
                                    type="checkbox"
                                    id="selectAllCarreras"
                                    checked={carrerasSeleccionadas.length === carreras.length && carreras.length > 0}
                                    onChange={seleccionarTodasCarreras}
                                />
                                <label htmlFor="selectAllCarreras">Seleccionar todas</label>
                            </div>
                            <div className="checkbox-grid">
                                {carreras.map(c => (
                                    <label key={c.idCarrera} className="checkbox-item">
                                        <input
                                            type="checkbox"
                                            checked={carrerasSeleccionadas.includes(c.idCarrera)}
                                            onChange={() => toggleCarrera(c.idCarrera)}
                                        />
                                        {c.nombre}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Semestres */}
                    <div className="form-field-group">
                        <label className="form-label"><i className="bi bi-book"></i> Semestres</label>
                        <div className="checkbox-container">
                            <div className="select-all">
                                <input
                                    type="checkbox"
                                    id="selectAllSemestres"
                                    checked={semestresSeleccionados.length === semestres.length && semestres.length > 0}
                                    onChange={seleccionarTodosSemestres}
                                />
                                <label htmlFor="selectAllSemestres">Seleccionar todos</label>
                            </div>
                            <div className="checkbox-grid">
                                {semestres.map(s => {
                                    const selected = semestresSeleccionados.includes(s.idSemestre);
                                    const meta = semestresMeta.find(m => m.idSemestre === s.idSemestre) || { numeroSemana: numeroSemana || '', fecha: fecha || '' };
                                    return (
                                        <div key={s.idSemestre} style={{ marginBottom: '8px' }}>
                                            <label className="checkbox-item" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <input
                                                    type="checkbox"
                                                    checked={selected}
                                                    onChange={() => toggleSemestre(s.idSemestre)}
                                                />
                                                <span>{`Semestre ${s.numeroSemestre} - ${s.periodo}`}</span>
                                            </label>
                                            {selected && (
                                                <div style={{ display: 'flex', gap: '10px', marginTop: '6px', alignItems: 'center' }}>
                                                    <label style={{ display: 'flex', flexDirection: 'column', fontSize: '0.9rem' }}>
                                                        Semana
                                                        <input
                                                            type="number"
                                                            min="1"
                                                            value={meta.numeroSemana}
                                                            onChange={(e) => updateSemestreMetaField(s.idSemestre, 'numeroSemana', e.target.value)}
                                                            style={{ width: '100px' }}
                                                        />
                                                    </label>
                                                    <label style={{ display: 'flex', flexDirection: 'column', fontSize: '0.9rem' }}>
                                                        Fecha
                                                        <input
                                                            type="date"
                                                            value={meta.fecha}
                                                            onChange={(e) => updateSemestreMetaField(s.idSemestre, 'fecha', e.target.value)}
                                                            style={{ width: '150px' }}
                                                        />
                                                    </label>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="form-btn form-btn-secondary" onClick={() => navigate('/actividades')}>
                            <i className="bi bi-x-lg"></i> Cancelar
                        </button>
                        <button type="submit" className="form-btn form-btn-primary">
                            <i className={`bi ${esEdicion ? 'bi-check-lg' : 'bi-save-fill'}`}></i> {esEdicion ? "Actualizar" : "Guardar"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ActividadComponent;





































/*
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { crearActividad } from '../../services/ActividadService';
import '../../lista.css';

export const ActividadComponent = () => {
    const navigate = useNavigate();

    const [actividad, setActividad] = useState({
        nombreActividad: '',
        descripcionActividad: '',
        numeroSemana: '',
        fecha: '',
        materiales: [''],
        responsables: [{
            nombreResponsable: '',
            nombreCargo: '',
            descripcionCargo: ''
        }],
        evidencias: [''],
        alumnos: [{
            nombreAlumno: '',
            apellidosAlumno: '',
            numeroControl: ''
        }]
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setActividad({
            ...actividad,
            [name]: value
        });
    };

    // Manejo de materiales
    const handleMaterialChange = (index, value) => {
        const newMateriales = [...actividad.materiales];
        newMateriales[index] = value;
        setActividad({
            ...actividad,
            materiales: newMateriales
        });
    };

    const addMaterial = () => {
        setActividad({
            ...actividad,
            materiales: [...actividad.materiales, '']
        });
    };

    // Manejo de responsables
    const handleResponsableChange = (index, field, value) => {
        const newResponsables = [...actividad.responsables];
        newResponsables[index] = {
            ...newResponsables[index],
            [field]: value
        };
        setActividad({
            ...actividad,
            responsables: newResponsables
        });
    };

    const addResponsable = () => {
        setActividad({
            ...actividad,
            responsables: [...actividad.responsables, {
                nombreResponsable: '',
                nombreCargo: '',
                descripcionCargo: ''
            }]
        });
    };

    // Manejo de evidencias
    const handleEvidenciaChange = (index, value) => {
        const newEvidencias = [...actividad.evidencias];
        newEvidencias[index] = value;
        setActividad({
            ...actividad,
            evidencias: newEvidencias
        });
    };

    const addEvidencia = () => {
        setActividad({
            ...actividad,
            evidencias: [...actividad.evidencias, '']
        });
    };

    // Manejo de alumnos
    const handleAlumnoChange = (index, field, value) => {
        const newAlumnos = [...actividad.alumnos];
        newAlumnos[index] = {
            ...newAlumnos[index],
            [field]: value
        };
        setActividad({
            ...actividad,
            alumnos: newAlumnos
        });
    };

    const addAlumno = () => {
        setActividad({
            ...actividad,
            alumnos: [...actividad.alumnos, {
                nombreAlumno: '',
                apellidosAlumno: '',
                numeroControl: ''
            }]
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        crearActividad(actividad)
            .then(() => {
                navigate('/actividades');
            })
            .catch(error => {
                console.error('Error al crear la actividad:', error);
            });
    };

    return (
        <div className="container mt-3">
            <h2>Nueva Actividad</h2>
            <form onSubmit={handleSubmit}>
                {/* Información básica 
                <div className="mb-3">
                    <label className="form-label">Nombre de la Actividad</label>
                    <input
                        type="text"
                        className="form-control"
                        name="nombreActividad"
                        value={actividad.nombreActividad}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Descripción</label>
                    <textarea
                        className="form-control"
                        name="descripcionActividad"
                        value={actividad.descripcionActividad}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="row mb-3">
                    <div className="col">
                        <label className="form-label">Número de Semana</label>
                        <input
                            type="number"
                            className="form-control"
                            name="numeroSemana"
                            value={actividad.numeroSemana}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="col">
                        <label className="form-label">Fecha</label>
                        <input
                            type="date"
                            className="form-control"
                            name="fecha"
                            value={actividad.fecha}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                </div>

                {/* Materiales *
                <div className="mb-3">
                    <label className="form-label">Materiales</label>
                    {actividad.materiales.map((material, index) => (
                        <div key={index} className="d-flex mb-2">
                            <input
                                type="text"
                                className="form-control"
                                value={material}
                                onChange={(e) => handleMaterialChange(index, e.target.value)}
                            />
                        </div>
                    ))}
                    <button type="button" className="btn btn-secondary" onClick={addMaterial}>
                        Agregar Material
                    </button>
                </div>

                {/* Responsables *
                <div className="mb-3">
                    <label className="form-label">Responsables</label>
                    {actividad.responsables.map((responsable, index) => (
                        <div key={index} className="card mb-2 p-3">
                            <div className="mb-2">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Nombre del Responsable"
                                    value={responsable.nombreResponsable}
                                    onChange={(e) => handleResponsableChange(index, 'nombreResponsable', e.target.value)}
                                />
                            </div>
                            <div className="mb-2">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Cargo"
                                    value={responsable.nombreCargo}
                                    onChange={(e) => handleResponsableChange(index, 'nombreCargo', e.target.value)}
                                />
                            </div>
                            <div>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Descripción del Cargo"
                                    value={responsable.descripcionCargo}
                                    onChange={(e) => handleResponsableChange(index, 'descripcionCargo', e.target.value)}
                                />
                            </div>
                        </div>
                    ))}
                    <button type="button" className="btn btn-secondary" onClick={addResponsable}>
                        Agregar Responsable
                    </button>
                </div>

                {/* Evidencias *
                <div className="mb-3">
                    <label className="form-label">Evidencias</label>
                    {actividad.evidencias.map((evidencia, index) => (
                        <div key={index} className="d-flex mb-2">
                            <input
                                type="text"
                                className="form-control"
                                value={evidencia}
                                onChange={(e) => handleEvidenciaChange(index, e.target.value)}
                            />
                        </div>
                    ))}
                    <button type="button" className="btn btn-secondary" onClick={addEvidencia}>
                        Agregar Evidencia
                    </button>
                </div>

                {/* Alumnos *
                <div className="mb-3">
                    <label className="form-label">Alumnos</label>
                    {actividad.alumnos.map((alumno, index) => (
                        <div key={index} className="card mb-2 p-3">
                            <div className="mb-2">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Nombre del Alumno"
                                    value={alumno.nombreAlumno}
                                    onChange={(e) => handleAlumnoChange(index, 'nombreAlumno', e.target.value)}
                                />
                            </div>
                            <div className="mb-2">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Apellidos"
                                    value={alumno.apellidosAlumno}
                                    onChange={(e) => handleAlumnoChange(index, 'apellidosAlumno', e.target.value)}
                                />
                            </div>
                            <div>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Número de Control"
                                    value={alumno.numeroControl}
                                    onChange={(e) => handleAlumnoChange(index, 'numeroControl', e.target.value)}
                                />
                            </div>
                        </div>
                    ))}
                    <button type="button" className="btn btn-secondary" onClick={addAlumno}>
                        Agregar Alumno
                    </button>
                </div>

                <div className="mb-3">
                    <button type="submit" className="btn btn-primary me-2">Guardar</button>
                    <button type="button" className="btn btn-secondary" onClick={() => navigate('/actividades')}>
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ActividadComponent;
*/