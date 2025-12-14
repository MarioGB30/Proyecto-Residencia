import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listUsers, deleteUser } from '../../services/UserService';
import { listMaestros } from '../../services/MaestroService';
import Modal from '../Modal/Modal';
import './ListUserComponent.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const ListUserComponent = () => {
  const [users, setUsers] = useState([]);
  const [maestroMap, setMaestroMap] = useState({}); // userId -> maestro
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [modal, setModal] = useState({ show: false, title: '', message: '', type: 'info' });
  const [deleteConfirm, setDeleteConfirm] = useState({ show: false, id: null, username: '' });
  const navigate = useNavigate();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const [usersRes, maestrosRes] = await Promise.all([
        listUsers(),
        listMaestros()
      ]);

      const maestros = Array.isArray(maestrosRes.data) ? maestrosRes.data : [];
      const map = {};
      maestros.forEach(m => {
        const candidateIds = [
          m.user?.id,
          m.user?.idUser,
          m.user?.idUsuario,
          m.user?.id_usuario,
          m.user?.userId,
          m.idUser,
          m.idUsuario,
          m.id_usuario,
          m.userId
        ].filter(Boolean);
        const userId = candidateIds.length ? candidateIds[0] : null;
        if (userId) {
          map[userId] = m;
        }
      });

      setMaestroMap(map);
      setUsers(usersRes.data);
    } catch (err) {
      setError('Error al cargar los usuarios');
      setModal({
        show: true,
        title: 'Error',
        message: `No se pudieron cargar los usuarios: ${err.message || 'Error desconocido'}`,
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id, username) => {
    setDeleteConfirm({ show: true, id, username });
  };

  const confirmDelete = async () => {
    try {
      await deleteUser(deleteConfirm.id);
      setUsers(users.filter(u => u.id !== deleteConfirm.id));
      setDeleteConfirm({ show: false, id: null, username: '' });
      setModal({
        show: true,
        title: 'Éxito',
        message: `El usuario "${deleteConfirm.username}" ha sido eliminado correctamente`,
        type: 'success'
      });
    } catch (err) {
      setDeleteConfirm({ show: false, id: null, username: '' });
      setModal({
        show: true,
        title: 'Error',
        message: `No se pudo eliminar el usuario: ${err.message || 'Error desconocido'}`,
        type: 'error'
      });
    }
  };

  const filteredUsers = users.filter(u => {
    const term = searchTerm.toLowerCase();
    const maestro = maestroMap ? maestroMap[u.id] : null;
    const maestroNombre = maestro ? `${maestro.nombre || ''} ${maestro.apellidoPaterno || ''} ${maestro.apellidoMaterno || ''}`.trim() : '';
    return (
      u.username.toLowerCase().includes(term) ||
      (u.role && u.role.toLowerCase().includes(term)) ||
      maestroNombre.toLowerCase().includes(term)
    );
  });

  const renderMaestroNombre = (user) => {
    const maestro = maestroMap ? maestroMap[user.id] : null;
    if (!maestro) return '-';
    const nombreCompleto = `${maestro.nombre || ''} ${maestro.apellidoPaterno || ''} ${maestro.apellidoMaterno || ''}`.trim();
    return nombreCompleto || maestro.nombre || '-';
  };

  if (loading) {
    return (
      <div className="list-user-container">
        <div className="loading-state">
          <i className="bi bi-arrow-clockwise"></i>
          <p>Cargando usuarios...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="list-user-container">
      <div className="list-view-header">
        <h1 className="list-view-title">
          <i className="bi bi-people-fill"></i> Gestión de Usuarios
        </h1>
        <button
          className="btn btn-primary btn-add"
          onClick={() => navigate('/users/formulario')}
        >
          <i className="bi bi-plus-circle-fill"></i> Nuevo Usuario
        </button>
      </div>

      {error && (
        <div className="error-message">
          <i className="bi bi-exclamation-triangle-fill"></i> {error}
        </div>
      )}

      <div className="search-container">
        <i className="bi bi-search"></i>
        <input
          type="text"
          placeholder="Buscar por usuario o rol..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="data-table-container">
        {filteredUsers.length === 0 ? (
          <div className="empty-state">
            <i className="bi bi-inbox"></i>
            <p>No hay usuarios registrados</p>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th><i className="bi bi-hash"></i> ID</th>
                <th><i className="bi bi-person"></i> Usuario</th>
                <th><i className="bi bi-shield-check"></i> Rol</th>
                <th><i className="bi bi-person-lines-fill"></i> Maestro/Tutor</th>
                <th style={{ textAlign: 'right' }}><i className="bi bi-gear-fill"></i> Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>
                    <strong>{user.username}</strong>
                  </td>
                  <td>
                    <span className={`role-badge role-${user.role?.toLowerCase()}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    {(user.role === 'TUTOR' || user.role === 'ROLE_TUTOR' || user.role === 'MAESTRO' || user.role === 'ROLE_MAESTRO')
                      ? renderMaestroNombre(user)
                      : '-'}
                  </td>
                  <td>
                    <div className="action-buttons-list">
                      <button
                        className="action-btn-list btn-list-edit"
                        onClick={() => navigate(`/users/formulario/editar/${user.id}`)}
                        title="Editar"
                      >
                        <i className="bi bi-pencil-fill"></i>
                      </button>
                      <button
                        className="action-btn-list btn-list-delete"
                        onClick={() => handleDelete(user.id, user.username)}
                        title="Eliminar"
                      >
                        <i className="bi bi-trash-fill"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal
        show={modal.show}
        onClose={() => setModal({ ...modal, show: false })}
        title={modal.title}
        message={modal.message}
        type={modal.type}
      />

      <Modal
        show={deleteConfirm.show}
        onClose={() => setDeleteConfirm({ show: false, id: null, username: '' })}
        title="Confirmar Eliminación"
        message={`¿Estás seguro de que deseas eliminar el usuario "${deleteConfirm.username}"?`}
        type="confirm"
        onConfirm={confirmDelete}
      />
    </div>
  );
};

export default ListUserComponent;
