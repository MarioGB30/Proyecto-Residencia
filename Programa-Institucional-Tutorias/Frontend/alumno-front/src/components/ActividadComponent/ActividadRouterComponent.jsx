import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import ListActividadComponent from './ListActividadComponent';
import ListActividadTutorComponent from './ListActividadTutorComponent';

const ActividadRouterComponent = () => {
  const authContext = useContext(AuthContext);
  const user = authContext?.user || null;

  // Si es TUTOR, muestra sus actividades
  if (user?.role === 'TUTOR' || user?.role === 'ROLE_TUTOR') {
    return <ListActividadTutorComponent />;
  }

  // Si es ADMIN u otro rol, muestra todas
  return <ListActividadComponent />;
};

export default ActividadRouterComponent;
