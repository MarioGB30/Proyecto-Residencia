import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { decodeToken, isTokenExpired } from '../utils/jwt';

// props: children, roles (array of allowed roles)
const ProtectedRoute = ({ children, roles }) => {
  const { user } = useContext(AuthContext);

  // If we have an authenticated user in context, use it.
  // If not, but there's a valid token in localStorage, use a temporary decoded user
  let effectiveUser = user;
  if (!effectiveUser) {
    const token = localStorage.getItem('authToken');
    if (token && !isTokenExpired(token)) {
      const data = decodeToken(token);
      if (data) {
        effectiveUser = { username: data.sub || data.username || null, role: data.role || (Array.isArray(data.roles) ? data.roles[0] : null) };
      }
    }
  }

  if (!effectiveUser) {
    return <Navigate to="/login" replace />;
  }

  if (roles && roles.length > 0) {
    const userRole = (effectiveUser.role || '').toString();
    const allowed = roles.some(r => {
      if (r.startsWith('ROLE_')) {
        return r === userRole || r === `ROLE_${userRole}`;
      }
      return r === userRole || `ROLE_${r}` === userRole;
    });
    if (!allowed) return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
