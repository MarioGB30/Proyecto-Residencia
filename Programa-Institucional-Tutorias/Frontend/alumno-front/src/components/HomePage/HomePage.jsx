import React, { useEffect, useState, useRef, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './HomePage.css';
import { listMaestros } from '../../services/MaestroService';
import { listActividades, listActividadesByTutor } from '../../services/ActividadService';
import { AuthContext } from '../../context/AuthContext';
import { getTutorIdFromToken } from '../../services/ActividadTutorService';

import { getConteoResponsable } from '../../services/ResponsableService';
import { getConteoCargo } from '../../services/CargoService';
import { getConteoEvidencia } from '../../services/EvidenciaService';
import { getConteoMaterial } from '../../services/MaterialService';
import { getConteoEspecialidad } from '../../services/EspecialidadService';
import { listCarreras } from '../../services/CarreraService';
import { listarAulaHorarios } from '../../services/AulaHorarioService';
import { listarPeriodos } from '../../services/PeriodoService';
import { getConteoEmpleados } from '../../services/EmpleadoService';
import { getConteoPuestos } from '../../services/PuestoService';

const HomePage = () => {
  const authContext = useContext(AuthContext);
  const user = authContext?.user || null;
  const isTutor = user?.role === 'ROLE_TUTOR' || user?.role === 'TUTOR';
  const isCoordinador = user?.role === 'COORDINADOR';
  const tutorId = getTutorIdFromToken();

  const [actividades, setActividades] = useState([]);
  const [maestros, setMaestros] = useState([]); // Renombrado para claridad
  const [maestroQuery, setMaestroQuery] = useState('');
  const [maestroFilter, setMaestroFilter] = useState('');
  const searchDebounce = useRef(null);
  const navigate = useNavigate();
  
  useEffect(() => {
    if (!isTutor && !isCoordinador) {
      cargarMaestros();
      cargarActividades();
      cargarConteos();
    } else if (isCoordinador) {
      // Para coordinador, cargar maestros/tutores
      cargarMaestros();
      cargarConteos();
    } else {
      // Para tutores, solo cargar sus actividades y tutorados
      cargarActividadesTutor();
    }
  }, [isTutor, isCoordinador]);

  const [conteos, setConteos] = useState({
    responsables: 0,
    cargos: 0,
    evidencias: 0,
    materiales: 0,
    especialidades: 0,
    carreras: 0,
    horarios: 0,
    periodos: 0
  });
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const cargarConteos = async () => {
    try {
      setLoading(true);
      setError(null);
      const [
        responsablesCount,
        cargosCount,
        evidenciasCount,
        materialesCount,
        especialidadesCount,
        carrerasList,
        horariosList,
        periodosList
      ] = await Promise.all([
        getConteoResponsable(),
        getConteoCargo(),
        getConteoEvidencia(),
        getConteoMaterial(),
        getConteoEspecialidad(),
        listCarreras(),
        listarAulaHorarios(),
        listarPeriodos()
      ]);

      setConteos({
        responsables: responsablesCount.data,
        cargos: cargosCount.data,
        evidencias: evidenciasCount.data,
        materiales: materialesCount.data,
        especialidades: especialidadesCount.data,
        carreras: Array.isArray(carrerasList.data) ? carrerasList.data.length : (carrerasList.data || 0),
        horarios: Array.isArray(horariosList.data) ? horariosList.data.length : (horariosList.data || 0),
        periodos: Array.isArray(periodosList.data) ? periodosList.data.length : (periodosList.data || 0)
      });

      // adicional: conteo de empleados y puestos (no en paralelo para compatibilidad)
      try {
        const empCount = await getConteoEmpleados();
        const puestoCount = await getConteoPuestos();
        setConteos(prev => ({ ...prev, empleados: empCount.data, puestos: puestoCount.data }));
      } catch (e) { console.warn('No hay conteo de empleados/puestos', e); }
    } catch (error) {
      console.error('Error al cargar conteos:', error);
      setError('Error al cargar los conteos. Por favor, intente de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  function cargarMaestros() {
    //setLoading(true);
    listMaestros()
      .then((response) => {
        setMaestros(response.data || []); // Asegura array
        //setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching maestros:", error);
        //setLoading(false);
        // Podrías añadir un estado para mostrar un mensaje de error aquí
        //setError("No se pudieron cargar los maestros.");
      });
  }


  function cargarActividades() {
    //setLoading(true);
    //setError(null);
    listActividades()
        .then((response) => {
            if (response.data && Array.isArray(response.data)) {
                setActividades(response.data);
            } else {
                console.warn("Formato inesperado en respuesta de listActividades:", response.data);
                setActividades([]);
            }
        })
        .catch((error) => {
            console.error('Error al obtener actividades:', error);
            setError("Error al cargar la lista de actividades. Intente de nuevo.");
            setActividades([]); // Clear data on error
        })
        .finally(() => {
            //setLoading(false);
        });
}

  const cargarActividadesTutor = async () => {
    try {
      setLoading(true);
      if (!tutorId) {
        console.warn('No tutor ID found');
        setActividades([]);
        return;
      }
      const response = await listActividadesByTutor(tutorId);
      if (response.data && Array.isArray(response.data)) {
        setActividades(response.data);
      } else {
        setActividades([]);
      }
    } catch (error) {
      console.error('Error al obtener actividades del tutor:', error);
      setError("Error al cargar las actividades. Intente de nuevo.");
      setActividades([]);
    } finally {
      setLoading(false);
    }
  };

  // Debounce search input so large lists don't re-render aggressively
  useEffect(() => {
    if (searchDebounce.current) clearTimeout(searchDebounce.current);
    searchDebounce.current = setTimeout(() => {
      setMaestroFilter(maestroQuery.trim());
    }, 300);
    return () => clearTimeout(searchDebounce.current);
  }, [maestroQuery]);

  const filteredMaestros = maestroFilter
    ? maestros.filter((maestro) => {
        const full = `${maestro.nombre || ''} ${maestro.apellidoPaterno || ''} ${maestro.apellidoMaterno || ''}`.toLowerCase();
        return full.includes(maestroFilter.toLowerCase());
      })
    : maestros;

  function openMaestroDetalles(maestro) {
    if (!maestro || !maestro.idMaestro) return;
    navigate(`/maestros/detalles/${maestro.idMaestro}`);
  }

  const adminStats = [
    { key: 'carreras', label: 'Carreras', value: conteos.carreras ?? 0, icon: 'bxs-graduation', to: '/carreras', accent: 'accent-blue' },
    { key: 'horarios', label: 'Horarios', value: conteos.horarios ?? 0, icon: 'bxs-calendar-week', to: '/aula-horarios', accent: 'accent-green' },
    { key: 'periodos', label: 'Periodos', value: conteos.periodos ?? 0, icon: 'bxs-time-five', to: '/periodos', accent: 'accent-gold' },
    { key: 'responsables', label: 'Responsables', value: conteos.responsables ?? 0, icon: 'bxs-user-account', to: '/responsables', accent: 'accent-indigo' },
    { key: 'cargos', label: 'Cargos', value: conteos.cargos ?? 0, icon: 'bxs-briefcase-alt-2', to: '/cargos', accent: 'accent-orange' },
    { key: 'evidencias', label: 'Evidencias', value: conteos.evidencias ?? 0, icon: 'bxs-file-check', to: '/evidencias', accent: 'accent-cyan' },
    { key: 'materiales', label: 'Materiales', value: conteos.materiales ?? 0, icon: 'bxs-package', to: '/materiales', accent: 'accent-rose' },
    { key: 'especialidades', label: 'Especialidades', value: conteos.especialidades ?? 0, icon: 'bxs-certification', to: '/especialidades', accent: 'accent-sand' },
    { key: 'empleados', label: 'Empleados', value: conteos.empleados ?? 0, icon: 'bxs-user', to: '/empleados', accent: 'accent-navy' },
    { key: 'puestos', label: 'Puestos', value: conteos.puestos ?? 0, icon: 'bxs-id-card', to: '/puestos', accent: 'accent-teal' }
  ];

  // Stats específicos para coordinador
  const coordinadorStats = [
    { key: 'horarios', label: 'Horarios-Aula', value: conteos.horarios ?? 0, icon: 'bxs-calendar-week', to: '/aula-horarios', accent: 'accent-green' },
    { key: 'tutores', label: 'Tutores', value: maestros.length ?? 0, icon: 'bxs-user-circle', to: '/maestros/tutores', accent: 'accent-blue' }
  ];

  const tutorLinks = [
    { to: '/mis-tutorados', icon: 'bxs-user-detail', title: 'Mis Tutorados', description: 'Ver estudiantes asignados' },
    { to: '/actividades', icon: 'bxs-tasks', title: 'Mis Actividades', description: 'Actividades en las que participo' },
    { to: '/mi-perfil', icon: 'bxs-user-circle', title: 'Mi Perfil', description: 'Gestionar mi cuenta' }
  ];

  const heroName = user?.nombre ? `Hola, ${user.nombre}` : 'Bienvenido';
  const heroSubtitle = isTutor
    ? 'Monitorea tus tutorados y próximas actividades en un mismo lugar.'
    : 'Administra carreras, periodos y actividad académica con un vistazo rápido.';



  return (
    <main className="home-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{isTutor ? 'Panel del tutor' : 'Panel administrativo'}</p>
          <h1>{heroName}</h1>
          <p className="hero-subtitle">{heroSubtitle}</p>
          <div className="hero-actions">
            {isTutor ? (
              <>
                <Link to="/mis-tutorados" className="btn primary">Ver tutorados</Link>
                <Link to="/actividades" className="btn ghost">Ver actividades</Link>
              </>
            ) : (
              <>
                <Link to="/reporte" className="btn primary">Abrir reportes</Link>
                <Link to="/actividades/formulario" className="btn ghost">Nueva actividad</Link>
              </>
            )}
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-card-row">
            <span>Actividades</span>
            <strong>{loading ? '...' : actividades.length}</strong>
          </div>
          {!isTutor && (
            <div className="hero-card-row">
              <span>Maestros</span>
              <strong>{loading ? '...' : maestros.length}</strong>
            </div>
          )}
          <div className="hero-card-row muted">
            <span>Actualizado</span>
            <strong>{new Date().toLocaleDateString()}</strong>
          </div>
        </div>
      </section>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {isTutor ? (
        <section className="tutor-layout">
          <div className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Acciones</p>
                <h3>Accesos rápidos</h3>
              </div>
            </div>
            <div className="quick-links">
              {tutorLinks.map((link) => (
                <Link key={link.to} to={link.to} className="quick-link-card">
                  <i className={`bx ${link.icon}`}></i>
                  <div>
                    <h3>{link.title}</h3>
                    <p>{link.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Agenda</p>
                <h3>Mis actividades</h3>
              </div>
              <button className="icon-btn" title="Nueva actividad" onClick={() => navigate('/actividades/formulario')}>
                <i className='bx bx-plus'></i>
              </button>
            </div>
            <ul className="activity-list">
              {actividades.length === 0 && (
                <li className="empty-activities">No hay actividades registradas</li>
              )}
              {actividades.map((actividad) => (
                <li key={actividad.id} className="activity-item" onClick={() => actividad.id && navigate(`/actividades/detalles/${actividad.id}`)} role="button" tabIndex={0}>
                  <div className="activity-main">
                    <p className="activity-title">{actividad.nombreActividad}</p>
                    <span className="activity-date">{actividad.fecha || 'Sin fecha'}</span>
                  </div>
                  <i className='bx bx-chevron-right'></i>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : isCoordinador ? (
        <>
          <section className="stats-grid">
            {coordinadorStats.map((stat) => (
              <Link key={stat.key} to={stat.to} className={`stat-card ${stat.accent}`}>
                <div className="stat-icon"><i className={`bx ${stat.icon}`}></i></div>
                <div className="stat-body">
                  <p>{stat.label}</p>
                  <h3>{loading ? '...' : stat.value}</h3>
                </div>
                <i className='bx bx-chevron-right stat-arrow'></i>
              </Link>
            ))}
          </section>

          <section className="panel-grid">
            <div className="panel">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Gestión de tutorías</p>
                  <h3>Tutores</h3>
                </div>
                <div className="head-controls">
                  <input
                    type="search"
                    className="home-search"
                    placeholder="Buscar tutores..."
                    value={maestroQuery}
                    onChange={(e) => setMaestroQuery(e.target.value)}
                    aria-label="Buscar tutores"
                  />
                  <i className='bx bx-filter' title="Filtros" aria-hidden="true"></i>
                </div>
              </div>

              {filteredMaestros.length === 0 ? (
                <div className="empty-activities">{loading ? 'Cargando datos...' : 'No hay tutores registrados'}</div>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Tutor</th>
                        <th>Especialidad</th>
                        <th>Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMaestros.map((maestro) => (
                        <tr
                          key={maestro.idMaestro}
                          className="clickable-row"
                          onClick={() => openMaestroDetalles(maestro)}
                          onKeyDown={(e) => { if (e.key === 'Enter') openMaestroDetalles(maestro); }}
                          tabIndex={0}
                          role="button"
                          title={`Ver detalles de ${maestro.nombre || ''}`}
                        >
                          <td>
                            <p>{`${maestro.nombre || ''} ${maestro.apellidoPaterno || ''} ${maestro.apellidoMaterno || ''}`.trim()}</p>
                          </td>
                          <td data-label="Especialidad">{maestro.especialidad?.nombre || '-'}</td>
                          <td data-label="Estado">
                            <span className={`status-badge ${maestro.esTutor ? 'tutor-yes' : 'tutor-no'}`}>
                              {maestro.esTutor ? 'Activo' : 'Inactivo'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        </>
      ) : (
        <>
          <section className="report-access">
            <Link to="/reporte" className="report-card" title="Ir a Reportes">
              <div className="report-icon"><i className='bx bxs-bar-chart-alt-2'></i></div>
              <div className="report-text">
                <h3>Reportes</h3>
                <p>Estadísticas, exportar y generar informes</p>
              </div>
              <div className="report-cta"><i className='bx bx-chevron-right'></i></div>
            </Link>
          </section>

          <section className="stats-grid">
            {adminStats.map((stat) => (
              <Link key={stat.key} to={stat.to} className={`stat-card ${stat.accent}`}>
                <div className="stat-icon">
                  <i className={`bx ${stat.icon}`}></i>
                </div>
                <div className="stat-body">
                  <p>{stat.label}</p>
                  <h3>{loading ? '...' : stat.value}</h3>
                </div>
                <i className='bx bx-chevron-right stat-arrow'></i>
              </Link>
            ))}
          </section>

          <section className="panel-grid">
            <div className="panel">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Equipo docente</p>
                  <h3>Maestros</h3>
                </div>
                <div className="head-controls">
                  <input
                    type="search"
                    className="home-search"
                    placeholder="Buscar maestros..."
                    value={maestroQuery}
                    onChange={(e) => setMaestroQuery(e.target.value)}
                    aria-label="Buscar maestros"
                  />
                  <i className='bx bx-filter' title="Filtros" aria-hidden="true"></i>
                </div>
              </div>

              {filteredMaestros.length === 0 ? (
                <div className="empty-activities">{loading ? 'Cargando datos...' : 'No hay maestros registrados'}</div>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Maestro</th>
                        <th>Especialidad</th>
                        <th>¿Tutor?</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMaestros.map((maestro) => (
                        <tr
                          key={maestro.idMaestro}
                          className="clickable-row"
                          onClick={() => openMaestroDetalles(maestro)}
                          onKeyDown={(e) => { if (e.key === 'Enter') openMaestroDetalles(maestro); }}
                          tabIndex={0}
                          role="button"
                          title={`Ver detalles de ${maestro.nombre || ''}`}
                        >
                          <td>
                            <p>{`${maestro.nombre || ''} ${maestro.apellidoPaterno || ''} ${maestro.apellidoMaterno || ''}`.trim()}</p>
                          </td>
                          <td data-label="Especialidad">{maestro.especialidad?.nombre || '-'}</td>
                          <td data-label="¿Es Tutor?">
                            <span className={`status-badge ${maestro.esTutor ? 'tutor-yes' : 'tutor-no'}`}>
                              {maestro.esTutor ? 'SI' : 'NO'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="panel">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Seguimiento</p>
                  <h3>Actividades recientes</h3>
                </div>
                <div className="head-controls">
                  <button className="icon-btn" title="Nueva actividad" onClick={() => navigate('/actividades/formulario')}>
                    <i className='bx bx-plus'></i>
                  </button>
                  <button className="icon-btn" title="Ver todas" onClick={() => navigate('/actividades')}>
                    <i className='bx bx-show'></i>
                  </button>
                </div>
              </div>
              <ul className="activity-list">
                {actividades.length === 0 && (
                  <li className="empty-activities">No hay actividades registradas</li>
                )}
                {actividades.slice(0, 6).map((actividad) => (
                  <li key={actividad.id} className="activity-item" onClick={() => actividad.id && navigate(`/actividades/detalles/${actividad.id}`)} role="button" tabIndex={0}>
                    <div className="activity-main">
                      <p className="activity-title">{actividad.nombreActividad}</p>
                      <span className="activity-date">{actividad.fecha || 'Sin fecha'}</span>
                    </div>
                    <i className='bx bx-chevron-right'></i>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}
    </main>
  );
};

export default HomePage;


{/*
import { BookOpen, User, Shield } from 'lucide-react'
import '../../HomePage.css';

const Card = ({ title, description, icon: Icon, color }) => (
  <div className={`p-6 rounded-2xl shadow-xl bg-white hover:bg-${color}-100 transition-all`}>
    <Icon className={`w-10 h-10 text-${color}-500 mb-4`} />
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
)

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 p-6" >
      <header className="text-center mb-12" >
        <h1 className="text-4xl font-bold text-indigo-700">Sistema de Tutorías Escolar</h1>
        <p className="mt-2 text-gray-700">Apoyando el desarrollo académico de nuestros estudiantes</p>
      </header>

      <section className="max-w-6xl mx-auto grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        <Card
          title="Soy Estudiante"
          description="Consulta tus tutorías, materias y solicita apoyo académico."
          icon={BookOpen}
          color="blue"
        />
        <Card
          title="Soy Tutor"
          description="Revisa tus tutorados, agenda sesiones y da seguimiento."
          icon={User}
          color="green"
        />
        <Card
          title="Administrador"
          description="Gestiona usuarios, materias, tutores y estadísticas."
          icon={Shield}
          color="purple"
        />
      </section>
    </div>
  )
}

export default HomePage
 */}
